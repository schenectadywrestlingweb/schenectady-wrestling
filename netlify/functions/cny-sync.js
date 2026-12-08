/**
 * Schenectady Patriots Wrestling — Automatic CNY Wrestling Sync (Netlify Function)
 * Fetches Schenectady Boys (#0258) & Niskayuna-Schenectady Girls (#0931) directly
 * from CNY Wrestling with safe AbortController timeouts, and caches for 24 hours.
 */

const BOYS_URL = 'https://www.cnywrestling.com/ii/teams/?id=0258';
const GIRLS_URL = 'https://www.cnywrestling.com/ii/teams/?id=0931';
const CACHE_TTL_SECONDS = 86400; // 24 hours
const FETCH_TIMEOUT_MS = 6500;

async function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, timeoutMs || FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      headers: { 'User-Agent': 'SchenectadyWrestlingHub/1.0' },
      signal: controller.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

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

function absolutizeCnyUrl(href) {
  if (!href) return '';
  if (/^https?:\/\//i.test(href)) return href;
  if (href.startsWith('/')) return 'https://www.cnywrestling.com' + href;
  return 'https://www.cnywrestling.com/ii/teams/' + href.replace(/^\.\//, '');
}

function parseTeamPage(html, division) {
  const roster = [];
  const schedule = [];
  let teamRecord = '';

  const recMatch = html.match(/(?:BOYS|GIRLS)\s+(\d+-\d+(?:\s*\(\d+-\d+\))?)/i);
  if (recMatch) teamRecord = recMatch[1].trim();

  const rowRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let rowMatch;
  while ((rowMatch = rowRegex.exec(html)) !== null) {
    const rowHtml = rowMatch[1];
    const cells = [];
    const cellRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
    let cMatch;
    while ((cMatch = cellRegex.exec(rowHtml)) !== null) {
      cells.push(cMatch[1]);
    }
    if (!cells.length) continue;

    const wrestlerLink = cells[0].match(/href=["']([^"']*wrestler\.php\?id=\d+[^"']*)["']/i);
    if (wrestlerLink && cells.length >= 3) {
      const name = stripTags(cells[0]);
      const grade = parseInt(stripTags(cells[1]), 10) || 10;
      const record = stripTags(cells[2]) || '0-0';
      const weight = cells[3] ? (stripTags(cells[3]) || '—') : '—';
      if (name && name.toLowerCase() !== 'name') {
        roster.push({
          name,
          grade,
          weight,
          record,
          cnyUrl: absolutizeCnyUrl(wrestlerLink[1])
        });
      }
      continue;
    }

    const dateText = stripTags(cells[0]);
    if (/^\d{2}\/\d{2}/.test(dateText) && cells.length >= 4) {
      const oppCell = cells[1];
      const opponent = stripTags(oppCell);
      const typeCode = stripTags(cells[2]).toLowerCase();
      const venue = stripTags(cells[3]);
      const resCell = cells[4] || '';
      const resText = stripTags(resCell);
      const boxLink = (oppCell + ' ' + resCell).match(/href=["']([^"']*(?:dualmeet|tournament)\.php\?[^"']+)["']/i);

      const isTime = /^\d{1,2}:\d{2}/.test(resText);
      const isScore = /^\d+\s*-\s*\d+$/.test(resText);
      let result = '';
      let teamScore = '';
      let oppScore = '';
      if (isScore) {
        const parts = resText.split('-').map(s => parseInt(s.trim(), 10));
        teamScore = String(parts[0]);
        oppScore = String(parts[1]);
        result = (parts[0] >= parts[1] ? 'W ' : 'L ') + parts[0] + '–' + parts[1];
      } else if (resText && !isTime && resText.toLowerCase() !== 'results') {
        result = resText;
      }

      const tag = typeCode === 'dm' ? (venue.toLowerCase() === 'home' ? 'Home Dual' : 'Dual')
        : typeCode === 'dmt' ? 'Dual Meet Tourn.'
        : typeCode === 'tou' ? 'Tournament'
        : 'Event';

      schedule.push({
        date: dateText,
        time: isTime ? resText : '',
        opponent,
        venue,
        type: venue.toLowerCase() === 'home' ? 'home' : (typeCode === 'dm' ? 'away' : 'tournament'),
        tag,
        status: result ? 'completed' : 'upcoming',
        result,
        teamScore,
        oppScore,
        boxScoreUrl: boxLink ? absolutizeCnyUrl(boxLink[1]) : (division === 'girls' ? GIRLS_URL : BOYS_URL)
      });
    }
  }

  return { teamRecord, roster, schedule };
}

exports.handler = async function (event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'public, max-age=' + CACHE_TTL_SECONDS
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  try {
    const [boysRes, girlsRes] = await Promise.all([
      fetchWithTimeout(BOYS_URL, FETCH_TIMEOUT_MS),
      fetchWithTimeout(GIRLS_URL, FETCH_TIMEOUT_MS)
    ]);

    if (!boysRes.ok || !girlsRes.ok) {
      throw new Error('CNY Wrestling upstream error: Boys ' + boysRes.status + ', Girls ' + girlsRes.status);
    }

    const [boysHtml, girlsHtml] = await Promise.all([boysRes.text(), girlsRes.text()]);
    const payload = {
      ok: true,
      syncedAt: new Date().toISOString(),
      ttlSeconds: CACHE_TTL_SECONDS,
      boys: parseTeamPage(boysHtml, 'varsity'),
      girls: parseTeamPage(girlsHtml, 'girls')
    };

    return { statusCode: 200, headers, body: JSON.stringify(payload) };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: false, error: String(err && err.message ? err.message : err) })
    };
  }
};
