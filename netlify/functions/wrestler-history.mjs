/** Public CNY Wrestling multi-season athlete history endpoint with cached, rate-limited refreshes. */
import { fetchWithRetry } from './_lib/cny-parser.mjs';
import { parseCareerMatches } from './_lib/career-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';
import { checkRateLimit } from './_lib/rate-limit.mjs';
import { coachPinIsConfigured, isValidCoachPin } from './_lib/coach-auth.mjs';

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CACHE_TTL_SECONDS = 21600;

function response(payload, status, headers) {
  return new Response(JSON.stringify(payload), { status, headers });
}

export default async (req) => {
  const url = new URL(req.url);
  const force = url.searchParams.get('force') === '1';
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Coach-Pin',
    'Cache-Control': force ? 'no-store' : 'public, max-age=1800, stale-while-revalidate=3600',
    'Netlify-CDN-Cache-Control': force ? 'no-store' : `public, durable, max-age=${CACHE_TTL_SECONDS}, stale-while-revalidate=86400`
  };

  if (req.method === 'OPTIONS') return new Response('', { status: 204, headers });
  if (req.method !== 'GET') return response({ ok: false, error: 'Method not allowed.' }, 405, headers);

  if (force) {
    if (!coachPinIsConfigured()) {
      return response({ ok: false, error: 'Forced history refresh is disabled until a 12+ character COACH_PIN is configured in Netlify.' }, 503, headers);
    }
    if (!isValidCoachPin(req.headers.get('x-coach-pin'))) {
      return response({ ok: false, error: 'Coach PIN required to force a live history refresh.' }, 401, headers);
    }
  }

  const rawUrl = (url.searchParams.get('url') || '').trim();
  const idMatch = rawUrl.match(/^https:\/\/(?:www\.)?cnywrestling\.com\/[a-z]{1,4}\/results\/wrestler\.php\?id=(\d+)$/i);
  if (!idMatch) {
    return response({ ok: false, error: 'Valid public CNY Wrestling wrestler profile URL required.' }, 400, headers);
  }

  const store = getVaultStore();
  if (!store) {
    return response({ ok: false, error: 'History refresh is unavailable because persistent cache storage is not configured.' }, 503, { ...headers, 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' });
  }

  const wrestlerId = idMatch[1];
  const cacheKey = 'wrestler-history/' + wrestlerId;
  let cached;
  try {
    cached = await readJson(store, cacheKey, null);
  } catch (error) {
    console.error('Wrestler history cache read failed:', error);
    return response({ ok: false, error: 'History cache is temporarily unavailable. No refresh was attempted.' }, 503, { ...headers, 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' });
  }

  const cachedAt = cached && cached.syncedAt ? Date.parse(cached.syncedAt) : 0;
  const cacheIsFresh = Boolean(cached && cached.ok && Number.isFinite(cachedAt) && Date.now() - cachedAt < CACHE_TTL_MS);
  if (!force && cacheIsFresh) {
    return response({ ...cached, source: 'cloud-cache' }, 200, headers);
  }

  const limiter = await checkRateLimit(store, req, {
    scope: force ? 'wrestler-history-force' : 'wrestler-history-refresh',
    limit: force ? 6 : 4,
    windowMs: 15 * 60 * 1000
  });
  if (!limiter.ok) {
    return response({ ok: false, error: 'Too many history refresh requests. Please try again later.' }, 429, {
      ...headers,
      'Cache-Control': 'no-store',
      'Retry-After': String(limiter.retryAfterSeconds)
    });
  }

  const fetched = await fetchWithRetry(rawUrl);
  if (fetched.ok) {
    const seasons = parseCareerMatches(fetched.html);
    const totalBouts = seasons.reduce((sum, season) => sum + season.bouts.length, 0);
    const payload = {
      ok: true,
      source: 'live',
      sourceUrl: rawUrl,
      syncedAt: new Date().toISOString(),
      seasonCount: seasons.length,
      totalBouts,
      seasons
    };
    try {
      await writeJson(store, cacheKey, payload);
    } catch (error) {
      console.error('Wrestler history cache write failed:', error);
      // Do not present a live response as a durable refresh when persistence failed.
      return response({ ok: false, error: 'The source loaded, but the history could not be safely saved. Please retry later.' }, 503, { ...headers, 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' });
    }
    return response(payload, 200, headers);
  }

  // A stale last-good cache is safer and more useful than dropping existing athlete history.
  if (cached && cached.ok) {
    return response({ ...cached, source: 'stale-cloud-cache', refreshWarning: 'CNY Wrestling could not be reached; showing the last saved public history.' }, 200, headers);
  }

  return response({
    ok: false,
    error: 'CNY Wrestling wrestler history temporarily unreachable (' + fetched.error + ')'
  }, 503, { ...headers, 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' });
};
