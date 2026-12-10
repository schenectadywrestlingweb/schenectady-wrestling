/**
 * Schenectady Patriots Wrestling — Hardened Multi-Season Wrestler Career History (Netlify Functions v2)
 * - 2-stage smart retry (4.2s + 2.5s)
 * - Persistent per-wrestler Netlify Blobs fallback cache ("wrestler-history/<id>")
 * - Zero noisy 502 crashes when CNY Wrestling temporarily blips
 */

import { fetchWithRetry } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson } from './_lib/vault-store.mjs';

const CACHE_TTL_SECONDS = 21600; // 6 hours Netlify Durable Edge Cache per wrestler

function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<[^>]+>/g, ' '));
}

function parseCareerMatches(html) {
  const seasons = [];
  const headingRe = /(\d{4}-\d{2}\s+Season[^<\n]*)/gi;
  const matches = [];
  let hm;
  while ((hm = headingRe.exec(html)) !== null) {
    matches.push({ title: stripTags(hm[1]), index: hm.index });
  }

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : html.length;
    const chunk = html.slice(start, end);
    const bouts = [];
    const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let rm;
    while ((rm = rowRe.exec(chunk)) !== null) {
      const cells = [];
      const tdRe = /<td[^>]*>([\s\S]*?)<\/td>/gi;
      let cm;
      while ((cm = tdRe.exec(rm[1])) !== null) {
        cells.push(stripTags(cm[1]));
      }
      if (cells.length >= 7 && /^\d{2}\/\d{2}\/\d{2}/.test(cells[0])) {
        const resRaw = cells[2] || '';
        const isWin = /^w/i.test(resRaw);
        bouts.push({
          date: cells[0],
          weight: cells[1],
          result: isWin ? 'W' : (/^l/i.test(resRaw) ? 'L' : resRaw),
          school: cells[3] || '',
          opponent: cells[4] || '',
          method: (cells[5] || '').toUpperCase(),
          score: cells[6] || '',
          event: cells[cells.length - 1] || ''
        });
      }
    }
    if (bouts.length) {
      seasons.push({ seasonLabel: matches[i].title, bouts });
    }
  }
  return seasons;
}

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
