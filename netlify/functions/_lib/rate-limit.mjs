import { createHash } from 'node:crypto';
import { readJson, writeJson } from './vault-store.mjs';

/**
 * Persistent best-effort rolling-window limiter for Netlify Functions.
 * Netlify's trusted connection-IP header is preferred; no caller-supplied IP header is trusted.
 * Blobs does not provide atomic increments, so this is an abuse barrier rather than
 * a substitute for a transactional rate-limit service at very high concurrency.
 */
export async function checkRateLimit(store, request, options = {}) {
  const scope = String(options.scope || 'default').replace(/[^a-z0-9_-]/gi, '-').slice(0, 48);
  const limit = Math.max(1, Number(options.limit) || 10);
  const windowMs = Math.max(1000, Number(options.windowMs) || 60000);
  const now = Date.now();
  const trustedIp = String(request.headers.get('x-nf-client-connection-ip') || '').trim();
  const fallback = 'ua:' + String(request.headers.get('user-agent') || 'unknown').slice(0, 160);
  const client = trustedIp || fallback;
  const digest = createHash('sha256').update(client, 'utf8').digest('hex').slice(0, 32);
  const key = `rate-limits/${scope}/${digest}`;

  const record = await readJson(store, key, { hits: [] });
  const hits = Array.isArray(record && record.hits)
    ? record.hits.filter((stamp) => Number.isFinite(Number(stamp)) && Number(stamp) > now - windowMs)
    : [];

  if (hits.length >= limit) {
    const retryAfterMs = Math.max(1000, windowMs - (now - Math.min(...hits)));
    return { ok: false, retryAfterSeconds: Math.ceil(retryAfterMs / 1000), remaining: 0 };
  }

  hits.push(now);
  await writeJson(store, key, { hits, updatedAt: new Date(now).toISOString() });
  return { ok: true, remaining: Math.max(0, limit - hits.length) };
}
