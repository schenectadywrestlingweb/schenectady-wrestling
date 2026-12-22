import { createHash, timingSafeEqual } from 'node:crypto';

const ALLOWED_HOSTS = new Set([
  'cnywrestling.com',
  'www.cnywrestling.com',
  'flowrestling.org',
  'www.flowrestling.org',
  'arena.flowrestling.org',
  'trackwrestling.com',
  'www.trackwrestling.com',
  'usabracketing.com',
  'www.usabracketing.com'
]);

function verifyCoachPin(provided) {
  const envPin = String(process.env.COACH_PIN || '').trim();
  if (!envPin) return { ok: false, configured: false };
  const raw = String(provided || '').trim();
  if (!raw) return { ok: false, configured: true };
  const providedDigest = createHash('sha256').update(raw, 'utf8').digest();
  const envDigest = createHash('sha256').update(envPin, 'utf8').digest();
  return { ok: timingSafeEqual(providedDigest, envDigest), configured: true };
}

function detectProvider(hostname) {
  const h = hostname.toLowerCase();
  if (h.includes('cnywrestling')) return 'CNY Wrestling';
  if (h.includes('flowrestling')) return 'FloWrestling';
  if (h.includes('trackwrestling')) return 'Trackwrestling';
  if (h.includes('usabracketing')) return 'USA Bracketing';
  return 'Unknown';
}

function stripHtmlToLines(html) {
  const cleaned = String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '\n')
    .replace(/<style[\s\S]*?<\/style>/gi, '\n')
    .replace(/<tr[^>]*>/gi, '\n')
    .replace(/<\/t[dh]>/gi, ' | ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|section|article)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ndash;|&mdash;/gi, '-')
    .replace(/\r/g, '\n');
  return cleaned
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length >= 6);
}

function normalizeMethod(raw) {
  const s = String(raw || '').toLowerCase();
  if (/pin|fall|\bf\b/.test(s)) return 'PIN';
  if (/forf|fft|\bfor\.?\b/.test(s)) return 'FFT';
  if (/tech|tf/.test(s)) return 'TF';
  if (/maj|md/.test(s)) return 'MD';
  if (/inj|def|dq/.test(s)) return 'INJ';
  return 'DEC';
}

function isPatriotTeam(str) {
  return /\b(schenectady|niskayuna[-\s]?schenectady|nisk[-\s]?schen|patriots|sch)\b/i.test(String(str || ''));
}

function extractEventTitle(html, fallbackProvider) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1) {
    const t = h1[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (t.length >= 4 && t.length <= 140) return t;
  }
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (title) {
    const t = title[1].replace(/<[^>]+>/g, '').replace(/\s*\|\s*(FloWrestling|Trackwrestling|CNY Wrestling|USA Bracketing).*$/i, '').replace(/\s+/g, ' ').trim();
    if (t.length >= 4 && t.length <= 140) return t;
  }
  return `${fallbackProvider} Results`;
}

function extractDate(text) {
  const iso = text.match(/\b(202[5-9]-\d{2}-\d{2})\b/);
  if (iso) return iso[1];
  const mdy = text.match(/\b(\d{1,2}\/\d{1,2}\/20\d{2}|\d{1,2}\/\d{1,2}\/\d{2})\b/);
  if (mdy) return mdy[1];
  const mon = text.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+20\d{2}\b/i);
  if (mon) return mon[0];
  return new Date().toISOString().slice(0, 10);
}

function extractDualScore(text) {
  // Match patterns like "Schenectady 48, Colonie 24" or "Schenectady 48 - Colonie 24"
  const pat1 = /\b(Schenectady(?:\s+Patriots)?|Niskayuna[-\s]Schenectady)\s+(\d{1,2})\s*[,–\-]\s*([A-Z][A-Za-z0-9 .'\-]{2,35}?)\s+(\d{1,2})\b/i;
  const m1 = text.match(pat1);
  if (m1) {
    const us = parseInt(m1[2], 10);
    const opp = parseInt(m1[4], 10);
    return { opponent: m1[3].trim(), teamScore: us, oppScore: opp, result: `${us >= opp ? 'W' : 'L'} ${us}–${opp}` };
  }
  const pat2 = /\b([A-Z][A-Za-z0-9 .'\-]{2,35}?)\s+(\d{1,2})\s*[,–\-]\s*(Schenectady(?:\s+Patriots)?|Niskayuna[-\s]Schenectady)\s+(\d{1,2})\b/i;
  const m2 = text.match(pat2);
  if (m2) {
    const opp = parseInt(m2[2], 10);
    const us = parseInt(m2[4], 10);
    return { opponent: m2[1].trim(), teamScore: us, oppScore: opp, result: `${us >= opp ? 'W' : 'L'} ${us}–${opp}` };
  }
  return null;
}

function parseUniversalBoxScoreLines(lines, division, eventTitle, dateStr, sourceUrl) {
  const bouts = [];
  const seen = new Set();
  let currentWeight = '';

  const boutRegex = /^(?:(\d{2,3})\s*(?:lbs?\.?|#)?\s*[:|\-–]?\s*)?([A-Z][A-Za-z'.\-]+(?:\s+[A-Z][A-Za-z'.\-]+){0,3})(?:\s*\(([^)]+)\))?\s+(?:over|def\.?|pinned|pin|beat|won by (?:fall|pin|forfeit|tech(?:nical)? fall|maj(?:or)? dec(?:ision)?|dec(?:ision)?) over)\s+([A-Z][A-Za-z'.\-]+(?:\s+[A-Z][A-Za-z'.\-]+){0,3})(?:\s*\(([^)]+)\))?(?:.*?\(([^)]+)\)|\s+(Fall|Pin|TF|Tech Fall|MD|Maj\.? Dec\.?|Dec\.?|Forf\.?|For\.?|Inj\.?)\s*([0-9:\-–]+(?:\s*\([^)]+\))?)?)?/i;

  for (const line of lines) {
    const wtHeading = line.match(/^(?:Weight\s*)?(\d{2,3})\s*(?:lbs?\.?)?$/i);
    if (wtHeading) {
      currentWeight = wtHeading[1];
      continue;
    }

    const m = line.match(boutRegex);
    if (!m) continue;

    const weight = m[1] || currentWeight || '';
    const winner = (m[2] || '').trim();
    const winnerSchool = (m[3] || '').trim();
    const loser = (m[4] || '').trim();
    const loserSchool = (m[5] || '').trim();
    const parenDetail = (m[6] || '').trim();
    const inlineMethod = (m[7] || '').trim();
    const inlineScore = (m[8] || '').trim();

    // Keep bout if either school matches Schenectady/Niskayuna-Schenectady, or if no schools are listed (dual meet box score)
    const winIsPatriot = isPatriotTeam(winnerSchool);
    const loseIsPatriot = isPatriotTeam(loserSchool);
    const hasSchools = Boolean(winnerSchool || loserSchool);
    if (hasSchools && !winIsPatriot && !loseIsPatriot) continue;

    const detail = parenDetail || `${inlineMethod} ${inlineScore}`.trim();
    const method = normalizeMethod(detail || line);
    const scoreMatch = detail.match(/(\d{1,2}:\d{2}|\d{1,2}\s*[-–]\s*\d{1,2})/);
    const score = scoreMatch ? scoreMatch[1] : (method === 'FFT' ? 'Forfeit' : '');

    const result = loseIsPatriot && !winIsPatriot ? 'L' : 'W';
    const wrestler = result === 'W' ? winner : loser;
    const opponent = result === 'W' ? loser : winner;
    const oppSchool = result === 'W' ? loserSchool : winnerSchool;

    if (!wrestler || !opponent || wrestler.length < 3 || opponent.length < 3) continue;
    const key = `${weight}|${wrestler.toLowerCase()}|${opponent.toLowerCase()}|${result}`;
    if (seen.has(key)) continue;
    seen.add(key);

    bouts.push({
      division: division === 'girls' ? 'girls' : (division === 'jv' ? 'jv' : 'varsity'),
      wrestler,
      date: dateStr,
      weight,
      result,
      opponent,
      school: oppSchool,
      method,
      score,
      event: eventTitle,
      boxScoreUrl: sourceUrl
    });
  }

  return bouts;
}

function parseJsonBouts(html, division, eventTitle, dateStr, sourceUrl) {
  // Handle FloWrestling __NEXT_DATA__ or embedded JSON bout arrays if present
  const nextData = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  if (!nextData) return [];
  try {
    const parsed = JSON.parse(nextData[1]);
    const text = JSON.stringify(parsed);
    const bouts = [];
    const seen = new Set();
    // Recursive walk for bout-like objects
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        for (const item of node) walk(item);
        return;
      }
      if (node.winnerName && node.loserName) {
        const winSchool = String(node.winnerTeam || node.winnerSchool || '');
        const loseSchool = String(node.loserTeam || node.loserSchool || '');
        const winPat = isPatriotTeam(winSchool);
        const losePat = isPatriotTeam(loseSchool);
        if (winPat || losePat) {
          const result = winPat ? 'W' : 'L';
          const wrestler = String(winPat ? node.winnerName : node.loserName).trim();
          const opponent = String(winPat ? node.loserName : node.winnerName).trim();
          const weight = String(node.weightClass || node.weight || '').replace(/[^0-9]/g, '');
          const method = normalizeMethod(node.winType || node.resultType || node.method || '');
          const score = String(node.score || node.fallTime || node.result || '').trim();
          const key = `${weight}|${wrestler.toLowerCase()}|${opponent.toLowerCase()}|${result}`;
          if (wrestler && opponent && !seen.has(key)) {
            seen.add(key);
            bouts.push({
              division: division === 'girls' ? 'girls' : (division === 'jv' ? 'jv' : 'varsity'),
              wrestler,
              date: dateStr,
              weight,
              result,
              opponent,
              school: winPat ? loseSchool : winSchool,
              method,
              score,
              event: eventTitle,
              boxScoreUrl: sourceUrl
            });
          }
        }
      }
      for (const k of Object.keys(node)) {
        if (typeof node[k] === 'object') walk(node[k]);
      }
    };
    if (text.length < 3_000_000) walk(parsed);
    return bouts;
  } catch (_) {
    return [];
  }
}

export default async function handler(req) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed.' }), { status: 405, headers });
  }

  const pin = req.headers.get('x-coach-pin') || '';
  const pinCheck = verifyCoachPin(pin);
  if (!pinCheck.configured) {
    return new Response(JSON.stringify({
      ok: false,
      error: 'Coach PIN is not configured on Netlify. Add COACH_PIN in Site configuration → Environment variables and redeploy.'
    }), { status: 503, headers });
  }
  if (!pinCheck.ok) {
    return new Response(JSON.stringify({ ok: false, error: 'Incorrect Coach PIN.' }), { status: 401, headers });
  }

  let body;
  try {
    body = await req.json();
  } catch (_) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON body.' }), { status: 400, headers });
  }

  if (body && body.action === 'verify') {
    return new Response(JSON.stringify({ ok: true, verified: true }), { status: 200, headers });
  }

  const rawUrl = String(body.url || '').trim();
  const division = String(body.division || 'varsity').toLowerCase();
  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl);
  } catch (_) {
    return new Response(JSON.stringify({ ok: false, error: 'Enter a valid https:// results URL.' }), { status: 400, headers });
  }

  if (parsedUrl.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsedUrl.hostname.toLowerCase())) {
    return new Response(JSON.stringify({
      ok: false,
      error: 'URL must be from cnywrestling.com, flowrestling.org, trackwrestling.com, or usabracketing.com.'
    }), { status: 400, headers });
  }

  const provider = detectProvider(parsedUrl.hostname);
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const res = await fetch(parsedUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SchenectadyPatriotsWrestling/4.6; +https://schenectadywrestling.com)',
        'Accept': 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8'
      },
      redirect: 'follow',
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return new Response(JSON.stringify({
        ok: false,
        provider,
        blocked: true,
        error: `${provider} returned HTTP ${res.status}. Use the Paste Page Text / HTML fallback below to import this box score in 1 click.`
      }), { status: 200, headers });
    }

    const html = await res.text();
    const eventTitle = extractEventTitle(html, provider);
    const lines = stripHtmlToLines(html);
    const joinedText = lines.join('\n');
    const dateStr = extractDate(joinedText);
    const dual = extractDualScore(joinedText);

    const jsonBouts = parseJsonBouts(html, division, eventTitle, dateStr, parsedUrl.toString());
    const textBouts = parseUniversalBoxScoreLines(lines, division, eventTitle, dateStr, parsedUrl.toString());
    const bouts = jsonBouts.length >= textBouts.length ? jsonBouts : textBouts;

    return new Response(JSON.stringify({
      ok: true,
      provider,
      url: parsedUrl.toString(),
      eventTitle,
      date: dateStr,
      division: division === 'girls' ? 'girls' : (division === 'jv' ? 'jv' : 'varsity'),
      dual,
      boutCount: bouts.length,
      bouts,
      warning: bouts.length === 0
        ? `${provider} loaded, but the bracket/box score is rendered dynamically via JavaScript. Open the link, press Ctrl+A → Ctrl+C, and paste into the fallback box below to parse all bouts instantly.`
        : ''
    }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({
      ok: false,
      provider,
      blocked: true,
      error: `Could not reach ${provider} directly (${err.message || 'timeout'}). Use the Paste Page Text / HTML fallback below to import immediately.`
    }), { status: 200, headers });
  }
}
