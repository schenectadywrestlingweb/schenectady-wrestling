/**
 * Schenectady Patriots Wrestling — Bulletproof Zero-502 CNY Wrestling Auto-Sync (Netlify Functions v2)
 * - Parallel Netlify Blobs pre-read + hard 6.0s Promise.race deadline (mathematically impossible to hit Netlify's 10s 502 timeout!)
 * - 2.8s primary + 1.6s retry per team, wrapped in hard global deadline
 * - Persists every live pull to Netlify Blobs ("cny/latest") with a 1.5s write cap
 * - Netlify Durable Edge Cache (15 min global edge / 5 min browser) to save ~95% function credits
 * - Supports ?force=1 cache bypass for instant Coach Setup / dual-night refreshes
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';

const BROWSER_TTL_SECONDS = 300; // 5 minutes browser cache
const CDN_TTL_SECONDS = 900;     // 15 minutes Netlify Durable Edge Cache
const GLOBAL_FETCH_DEADLINE_MS = 6000; // Hard 6.0s cap so Lambda NEVER hits Netlify's 10s 502 timeout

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
    'Access-Control-Allow-Methods': 'GET, OPTIONS'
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
      : `public, max-age=${BROWSER_TTL_SECONDS}, stale-while-revalidate=600`,
    'Netlify-CDN-Cache-Control': forceRefresh
      ? 'no-store'
      : `public, durable, max-age=${CDN_TTL_SECONDS}, stale-while-revalidate=3600`
  };

  const store = getVaultStore();

  try {
    // Run live CNY fetch AND Blobs cache pre-read in parallel, both with hard deadlines
    const timedOutResult = {
      boysFetch: { ok: false, error: 'CNY timeout (>6s)' },
      girlsFetch: { ok: false, error: 'CNY timeout (>6s)' },
      boys: null,
      girls: null
    };

    const [cnyRes, cloudCached] = await Promise.all([
      withTimeout(fetchBothCnyTeams(), GLOBAL_FETCH_DEADLINE_MS, timedOutResult),
      withTimeout(readJson(store, 'cny/latest', null), 2000, null)
    ]);

    const { boysFetch, girlsFetch, boys: liveBoys, girls: liveGirls } = cnyRes || timedOutResult;

    const boys = liveBoys || (warmCache && warmCache.boys) || (cloudCached && cloudCached.boys) || null;
    const girls = liveGirls || (warmCache && warmCache.girls) || (cloudCached && cloudCached.girls) || null;

    if (boys || girls) {
      const syncedAt = (liveBoys || liveGirls)
        ? new Date().toISOString()
        : ((cloudCached && cloudCached.syncedAt) || (warmCache && warmCache.syncedAt) || new Date().toISOString());

      const source = (liveBoys && liveGirls)
        ? 'live'
        : (liveBoys || liveGirls) ? 'partial-live' : 'cloud-cache';

      const payload = {
        ok: true,
        source,
        syncedAt,
        ttlSeconds: CDN_TTL_SECONDS,
        partial: !(liveBoys && liveGirls),
        boys,
        girls
      };

      if (liveBoys || liveGirls) {
        warmCache = { boys, girls, syncedAt };
        await withTimeout(writeJson(store, 'cny/latest', { boys, girls, syncedAt, source }), 1500, false);
      }

      return new Response(JSON.stringify(payload), { status: 200, headers });
    }

    return new Response(
      JSON.stringify({
        ok: false,
        error: `CNY Wrestling slow/unreachable (Boys: ${(boysFetch && boysFetch.error) || 'timeout'}, Girls: ${(girlsFetch && girlsFetch.error) || 'timeout'})`
      }),
      {
        status: 200,
        headers: { ...corsBase, 'Cache-Control': 'no-store' }
      }
    );
  } catch (err) {
    const cloudCached = await withTimeout(readJson(store, 'cny/latest', null), 1500, null);
    const boys = (warmCache && warmCache.boys) || (cloudCached && cloudCached.boys) || null;
    const girls = (warmCache && warmCache.girls) || (cloudCached && cloudCached.girls) || null;
    if (boys || girls) {
      return new Response(
        JSON.stringify({
          ok: true,
          source: 'cloud-cache-fallback',
          degraded: true,
          syncedAt: (cloudCached && cloudCached.syncedAt) || (warmCache && warmCache.syncedAt) || new Date().toISOString(),
          boys,
          girls,
          warning: String(err && err.message ? err.message : err)
        }),
        { status: 200, headers: { ...corsBase, 'Cache-Control': 'public, max-age=120' } }
      );
    }
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'CNY sync warning: ' + String(err && err.message ? err.message : err)
      }),
      { status: 200, headers: { ...corsBase, 'Cache-Control': 'no-store' } }
    );
  }
};
