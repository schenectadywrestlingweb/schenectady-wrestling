/**
 * Schenectady Patriots Wrestling — Full Multi-Season Wrestler Career Match History (Netlify Function)
 * Fetches an individual wrestler's CNY Wrestling career page and parses every season's
 * full bout-by-bout match history (Date, Weight, Result, Opponent, Method, Score, Event)
 * going back as many seasons as CNY Wrestling records for that athlete.
 */

const CACHE_TTL_SECONDS = 900; // 15 minutes
const FETCH_TIMEOUT_MS = 6500;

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
  // Split by season headings like "2025-26 Season - Junior, 126lbs - Niskayuna-Schenectady"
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
      seasons.push({
        seasonLabel: matches[i].title,
        bouts: bouts
      });
    }
  }
  return seasons;
}

exports.handler = async function (event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': ((event.queryStringParameters && event.queryStringParameters.force === '1') ? 'no-store' : 'public, max-age=300, s-maxage=' + CACHE_TTL_SECONDS)
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  const rawUrl = ((event.queryStringParameters && event.queryStringParameters.url) || '').trim();
  if (!/^https:\/\/(www\.)?cnywrestling\.com\/[a-z]+\/results\/wrestler\.php\?id=\d+/i.test(rawUrl)) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Valid CNY Wrestling wrestler URL required.' })
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(rawUrl, {
      headers: { 'User-Agent': 'SchenectadyWrestlingHub/1.0' },
      signal: controller.signal
    });
    if (!res.ok) throw new Error('CNY Wrestling returned HTTP ' + res.status);
    const html = await res.text();
    const seasons = parseCareerMatches(html);
    const totalBouts = seasons.reduce(function (sum, s) { return sum + s.bouts.length; }, 0);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        sourceUrl: rawUrl,
        seasonCount: seasons.length,
        totalBouts: totalBouts,
        seasons: seasons
      })
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ ok: false, error: String(err && err.message ? err.message : err) })
    };
  } finally {
    clearTimeout(timer);
  }
};
