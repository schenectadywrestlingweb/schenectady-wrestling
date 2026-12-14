/**
 * Schenectady Patriots Wrestling — Ultra-Low-Credit CNY Auto-Sync (Netlify Functions v2)
 * - Normal public traffic NEVER scrapes CNY Wrestling live: serves the pre-synced Blobs snapshot
 *   (updated by the scheduled Netlify snapshot function when a recent cloud snapshot is available) with a 6-hour Netlify Durable Edge Cache.
 * - Only scrapes CNY Wrestling live when ?force=1 is passed (Coach Setup Health Check).
 * - Hard 6.0s Promise.race deadline so 10s 502 timeouts are impossible.
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';
import { checkRateLimit } from './_lib/rate-limit.mjs';
import { coachPinIsConfigured, isValidCoachPin } from './_lib/coach-auth.mjs';

const BROWSER_TTL_SECONDS = 86400;  // 24 hours browser cache
const CDN_TTL_SECONDS = 604800;     // 7 days (weekly) Netlify Durable Edge Cache
const GLOBAL_FETCH_DEADLINE_MS = 6000;

let warmCache = null;

function withTimeout(promise, ms, fallbackVal) {
  let timer;
  return Promise.race([
    promise.catch(() => fallbackVal),
    new Promise((resolve) => {
      timer = setTimeout(() => resolve(fallbackVal), ms);
    })
  ]).finally(() => clearTimeout(timer));
}

export default async (req) => {
  const corsBase = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'X-Coach-Pin'
  };

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers: corsBase });
  }

  let forceRefresh = false;
  try {
    const url = new URL(req.url);
    forceRefresh = url.searchParams.get('force') === '1' || url.searchParams.get('force') === 'true';
  } catch {
    forceRefresh = false;
  }

  const headers = {
    ...corsBase,
    'Cache-Control': forceRefresh
      ? 'no-store, no-cache, must-revalidate'
      : `public, max-age=${BROWSER_TTL_SECONDS}, stale-while-revalidate=7200`,
    'Netlify-CDN-Cache-Control': forceRefresh
      ? 'no-store'
      : `public, durable, max-age=${CDN_TTL_SECONDS}, stale-while-revalidate=86400`
  };

  // Public visitors can read the cached snapshot, but only an authenticated coach
  // may trigger a live upstream scrape that consumes server resources.
  if (forceRefresh) {
    if (!coachPinIsConfigured()) {
      return new Response(JSON.stringify({ ok: false, error: 'Live CNY refresh is disabled until a 12+ character COACH_PIN is configured in Netlify.' }), { status: 503, headers });
    }
    if (!isValidCoachPin(req.headers.get('x-coach-pin'))) {
      return new Response(JSON.stringify({ ok: false, error: 'Coach PIN required to force a live CNY refresh.' }), { status: 401, headers });
    }
  }

  const store = getVaultStore();
  if (!store) {
    return new Response(JSON.stringify({ ok: false, error: 'Persistent CNY snapshot storage is unavailable.' }), { status: 503, headers: { ...headers, 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' } });
  }

  try {
    const rate = await checkRateLimit(store, req, {
      scope: forceRefresh ? 'cny-sync-force' : 'cny-sync-public',
      limit: forceRefresh ? 3 : 120,
      windowMs: forceRefresh ? 15 * 60 * 1000 : 5 * 60 * 1000
    });
    if (!rate.ok) {
      return new Response(JSON.stringify({ ok: false, error: 'CNY sync is being requested too frequently. Please retry later.' }), {
        status: 429,
        headers: { ...headers, 'Retry-After': String(rate.retryAfterSeconds), 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' }
      });
    }
    // Default (public visitors): serve pre-synced Netlify Blobs snapshot directly (fast, zero CNY scraping)
    if (!forceRefresh) {
      const cloudCached = warmCache || await withTimeout(readJson(store, 'cny/latest', null), 2000, { __readFailed: true });
      if (cloudCached && cloudCached.__readFailed) throw new Error('Persistent CNY snapshot read timed out or failed.');
      if (cloudCached && (cloudCached.boys || cloudCached.girls)) {
        warmCache = cloudCached;
        return new Response(
          JSON.stringify({
            ok: true,
            source: 'scheduled-cloud-cache',
            syncedAt: cloudCached.syncedAt || new Date().toISOString(),
            ttlSeconds: CDN_TTL_SECONDS,
            boys: cloudCached.boys || null,
            girls: cloudCached.girls || null
          }),
          { status: 200, headers }
        );
      }
      // If Blobs does not yet contain a scheduled snapshot, return clean standby (site uses built-in stats)
      return new Response(
        JSON.stringify({
          ok: true,
          source: 'standby-until-next-scheduled-sync',
          syncedAt: new Date().toISOString(),
          ttlSeconds: CDN_TTL_SECONDS,
          boys: null,
          girls: null
        }),
        { status: 200, headers }
      );
    }

    // Coach Setup explicit ?force=1 live pull
    const timedOutResult = {
      boysFetch: { ok: false, error: 'CNY timeout (>6s)' },
      girlsFetch: { ok: false, error: 'CNY timeout (>6s)' },
      boys: null,
      girls: null
    };

    const [cnyRes, cloudCached] = await Promise.all([
      withTimeout(fetchBothCnyTeams(), GLOBAL_FETCH_DEADLINE_MS, timedOutResult),
      withTimeout(readJson(store, 'cny/latest', null), 2000, { __readFailed: true })
    ]);

    const { boysFetch, girlsFetch, boys: liveBoys, girls: liveGirls } = cnyRes || timedOutResult;
    if (cloudCached && cloudCached.__readFailed) throw new Error('Persistent CNY snapshot read timed out or failed.');
    const boys = liveBoys || (warmCache && warmCache.boys) || (cloudCached && cloudCached.boys) || null;
    const girls = liveGirls || (warmCache && warmCache.girls) || (cloudCached && cloudCached.girls) || null;

    if (boys || girls) {
      const syncedAt = (liveBoys || liveGirls)
        ? new Date().toISOString()
        : ((cloudCached && cloudCached.syncedAt) || (warmCache && warmCache.syncedAt) || new Date().toISOString());
      const source = (liveBoys && liveGirls) ? 'live' : (liveBoys || liveGirls) ? 'partial-live' : 'cloud-cache';

      if (liveBoys || liveGirls) {
        warmCache = { boys, girls, syncedAt };
        await writeJson(store, 'cny/latest', { boys, girls, syncedAt, source });
      }

      return new Response(
        JSON.stringify({ ok: true, source, syncedAt, ttlSeconds: CDN_TTL_SECONDS, boys, girls }),
        { status: 200, headers }
      );
    }

    const boysErr = (boysFetch && boysFetch.error) || 'timeout';
    const girlsErr = (girlsFetch && girlsFetch.error) || 'timeout';
    const isFirewall511 = /511|403/.test(boysErr) || /511|403/.test(girlsErr);
    return new Response(
      JSON.stringify({
        ok: true,
        source: isFirewall511 ? 'cny-firewall-standby' : 'standby-fallback',
        cnyBlocked: isFirewall511,
        syncedAt: new Date().toISOString(),
        warning: isFirewall511
          ? `CNY Wrestling firewall blocked cloud server IP (Boys: ${boysErr}, Girls: ${girlsErr}) — serving verified built-in 2026–27 stats cleanly.`
          : `CNY Wrestling slow/unreachable (Boys: ${boysErr}, Girls: ${girlsErr}) — serving built-in stats.`,
        boys: null,
        girls: null
      }),
      { status: 200, headers: { ...corsBase, 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'CNY sync is temporarily unavailable. No new snapshot was confirmed.' }),
      { status: 503, headers: { ...corsBase, 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' } }
    );
  }
};
