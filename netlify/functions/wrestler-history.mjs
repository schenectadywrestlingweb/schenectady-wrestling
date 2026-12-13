/** Public CNY Wrestling multi-season athlete history endpoint. */
import { fetchWithRetry } from './_lib/cny-parser.mjs';
import { parseCareerMatches } from './_lib/career-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';

const CACHE_TTL_SECONDS = 21600; // 6 hours Netlify Durable Edge Cache per wrestler

export default async (req) => {
  const url = new URL(req.url);
  const force = url.searchParams.get('force') === '1';
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': force ? 'no-store' : 'public, max-age=1800, stale-while-revalidate=3600',
    'Netlify-CDN-Cache-Control': force ? 'no-store' : `public, durable, max-age=${CACHE_TTL_SECONDS}, stale-while-revalidate=86400`
  };

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers });
  }

  const rawUrl = (url.searchParams.get('url') || '').trim();
  const idMatch = rawUrl.match(/^https:\/\/(?:www\.)?cnywrestling\.com\/[a-z]+\/results\/wrestler\.php\?id=(\d+)/i);
  if (!idMatch) {
    return new Response(JSON.stringify({ ok: false, error: 'Valid CNY Wrestling wrestler URL required.' }), { status: 400, headers });
  }

  const wrestlerId = idMatch[1];
  const cacheKey = 'wrestler-history/' + wrestlerId;
  const store = getVaultStore();

  const fetched = await fetchWithRetry(rawUrl);
  if (fetched.ok) {
    const seasons = parseCareerMatches(fetched.html);
    const totalBouts = seasons.reduce((sum, s) => sum + s.bouts.length, 0);
    const payload = {
      ok: true,
      source: 'live',
      sourceUrl: rawUrl,
      syncedAt: new Date().toISOString(),
      seasonCount: seasons.length,
      totalBouts,
      seasons
    };
    await writeJson(store, cacheKey, payload);
    return new Response(JSON.stringify(payload), { status: 200, headers });
  }

  // Fallback to persistent Netlify Blobs cache if CNY temporarily times out
  const cached = await readJson(store, cacheKey, null);
  if (cached && cached.ok) {
    return new Response(JSON.stringify({ ...cached, source: 'cloud-cache' }), { status: 200, headers });
  }

  return new Response(JSON.stringify({
    ok: false,
    error: 'CNY Wrestling wrestler history temporarily unreachable (' + fetched.error + ')'
  }), {
    status: 200,
    headers: { ...headers, 'Cache-Control': 'no-store' }
  });
};
