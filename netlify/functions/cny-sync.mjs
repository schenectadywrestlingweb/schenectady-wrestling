/**
 * Schenectady Patriots Wrestling — Upgraded CNY Wrestling Auto-Sync (Netlify Functions v2)
 * - 2-stage smart retry (4.2s + 2.6s) safely under Netlify's 10s limit
 * - Persists every live pull to Netlify Blobs ("cny/latest") so cold starts NEVER fail even if CNY blips
 * - Supports ?force=1 cache bypass
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';

const BROWSER_TTL_SECONDS = 120; // 2 minutes browser cache (fast dual-night updates)
const CDN_TTL_SECONDS = 180;     // 3 minutes Netlify CDN edge cache (fast dual-night updates)

let warmCache = null;

export default async (req) => {
  const url = new URL(req.url);
  const forceRefresh = url.searchParams.get('force') === '1' || url.searchParams.get('force') === 'true';

  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': forceRefresh
      ? 'no-store, no-cache, must-revalidate'
      : `public, max-age=${BROWSER_TTL_SECONDS}, s-maxage=${CDN_TTL_SECONDS}, stale-while-revalidate=300`
  };

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers });
  }

  const store = getVaultStore();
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
      error: `CNY Wrestling temporary timeout/error (Boys: ${boysFetch.error}, Girls: ${girlsFetch.error})`
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-store'
      }
    }
  );
};
