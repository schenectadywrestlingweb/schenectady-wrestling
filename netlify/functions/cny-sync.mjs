/**
 * Schenectady Patriots Wrestling — Hardened CNY Wrestling Auto-Sync (Netlify Functions v2)
 * - 3.2s primary + 1.8s retry (5.0s max total, safely under Netlify's 10s limit)
 * - Full try/catch wrapper: NEVER returns a 500/502 crash
 * - Persists every live pull to Netlify Blobs ("cny/latest") for instant resilience
 * - Netlify Durable Edge Cache (15 min global edge / 5 min browser) to save 95%+ function credits
 * - Supports ?force=1 cache bypass for instant Coach Setup / dual-night refreshes
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';

const BROWSER_TTL_SECONDS = 300; // 5 minutes browser cache
const CDN_TTL_SECONDS = 900;     // 15 minutes Netlify Durable Edge Cache (slashes function credits ~95%)

let warmCache = null;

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
    const { boysFetch, girlsFetch, boys: liveBoys, girls: liveGirls } = await fetchBothCnyTeams();

    let cloudCached = null;
    if (!liveBoys || !liveGirls) {
      cloudCached = await readJson(store, 'cny/latest', null);
    }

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
        await writeJson(store, 'cny/latest', { boys, girls, syncedAt, source });
      }

      return new Response(JSON.stringify(payload), { status: 200, headers });
    }

    return new Response(
      JSON.stringify({
        ok: false,
        error: `CNY Wrestling temporary timeout/error (Boys: ${boysFetch.error || 'none'}, Girls: ${girlsFetch.error || 'none'})`
      }),
      {
        status: 200,
        headers: { ...corsBase, 'Cache-Control': 'no-store' }
      }
    );
  } catch (err) {
    // Never crash with a 500/502 — serve last known Blobs or warm cache cleanly
    const cloudCached = await readJson(store, 'cny/latest', null);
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
        error: 'CNY sync handler warning: ' + String(err && err.message ? err.message : err)
      }),
      { status: 200, headers: { ...corsBase, 'Cache-Control': 'no-store' } }
    );
  }
};
