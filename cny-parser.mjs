/**
 * Shared CNY Wrestling Live Fetcher & Parser (Boys #0258 & Girls #0931)
 * Hardened for Netlify 10s free-tier limit: 3.2s primary + 1.8s retry (5.0s max total),
 * standard browser headers, and try/catch-wrapped parsing so malformed HTML never crashes.
 */

export const BOYS_URL = 'https://www.cnywrestling.com/ii/teams/?id=0258';
export const GIRLS_URL = 'https://www.cnywrestling.com/ii/teams/?id=0931';

const PRIMARY_TIMEOUT_MS = 3200;
const RETRY_TIMEOUT_MS = 1800;

export async function fetchHtmlOnce(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || PRIMARY_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: {
        // Identify this scheduled public fetch honestly; do not impersonate a
        // logged-in browser or attempt to evade the source's access controls.
        'User-Agent': 'SchenectadyPatriotsWrestlingBot/1.0 (public roster and dual-results refresh)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.8'
      },
      redirect: 'follow',
      signal: controller.signal
    });
    if (!res.ok) {
      return { ok: false, status: res.status, html: '', error: 'HTTP ' + res.status };
    }
    const html = await res.text();
    return { ok: Boolean(html), status: res.status, html: html || '', error: html ? '' : 'Empty body' };
  } catch (err) {
    return { ok: false, status: 0, html: '', error: String(err && err.message ? err.message : err) };
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchWithRetry(url) {
  const first = await fetchHtmlOnce(url, PRIMARY_TIMEOUT_MS);
  if (first.ok) return first;
  const second = await fetchHtmlOnce(url, RETRY_TIMEOUT_MS);
  return second.ok ? second : first;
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

export function absolutizeCnyUrl(href) {
  if (!href) return '';
  try {
    return new URL(href, 'https://www.cnywrestling.com/ii/teams/').toString();
  } catch {
    if (/^https?:\/\//i.test(href)) return href;
    if (href.startsWith('/')) return 'https://www.cnywrestling.com' + href;
    return 'https://www.cnywrestling.com/ii/teams/' + href.replace(/^\.\//, '');
  }
}

function parseScoreString(resText) {
  const m = String(resText || '').trim().match(/^(?:([WL])\s*)?(\d+)\s*[-–]\s*(\d+)$/i);
  if (!m) return null;
  const p0 = parseInt(m[2], 10);
  const p1 = parseInt(m[3], 10);
  const wl = m[1] ? m[1].toUpperCase() : (p0 >= p1 ? 'W' : 'L');
  return {
    teamScore: String(p0),
    oppScore: String(p1),
    result: wl + ' ' + p0 + '–' + p1
  };
}

export function parseTeamPage(html, division) {
  const roster = [];
  const schedule = [];
  let teamRecord = '';

  const plainText = stripTags(html);
  const recRegex = division === 'girls'
    ? /GIRLS\s+(\d+-\d+(?:\s*\(\d+-\d+\))?)/i
    : /BOYS\s+(\d+-\d+(?:\s*\(\d+-\d+\))?)/i;
  const recMatch = plainText.match(recRegex) || plainText.match(/(?:BOYS|GIRLS)\s+(\d+-\d+(?:\s*\(\d+-\d+\))?)/i);
  if (recMatch) teamRecord = recMatch[1].trim();

  let lastDate = '';
  let lastVenue = '';
  let lastDmtName = '';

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

    // 1. Roster row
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

    // 2. Schedule row (either dated MM/DD or blank-date DMT sub-row)
    const dateText = stripTags(cells[0]);
    const isDatedRow = /^\d{1,2}\/\d{1,2}/.test(dateText) && cells.length >= 4;
    const isDmtSubRow = !dateText && lastDate && cells.length >= 5 && stripTags(cells[1]) && !stripTags(cells[2]);

    if (isDatedRow || isDmtSubRow) {
      const oppCell = cells[1];
      const opponent = stripTags(oppCell);
      if (!opponent || opponent.toLowerCase() === 'event' || opponent.toLowerCase() === 'opponent') continue;

      const typeCode = isDatedRow ? stripTags(cells[2]).toLowerCase() : 'dm';
      const venue = isDatedRow ? stripTags(cells[3]) : lastVenue;
      const resCell = cells[4] || '';
      const resText = stripTags(resCell);
      const boxLink = (oppCell + ' ' + resCell).match(/href=["']([^"']*(?:dualmeet|tournament)\.php\?[^"']+)["']/i);

      if (isDatedRow) {
        lastDate = dateText;
        lastVenue = venue;
        lastDmtName = typeCode === 'dmt' ? opponent : '';
      }

      const isTime = /^\d{1,2}:\d{2}/.test(resText);
      const parsedScore = parseScoreString(resText);
      let result = '';
      let teamScore = '';
      let oppScore = '';
      if (parsedScore) {
        teamScore = parsedScore.teamScore;
        oppScore = parsedScore.oppScore;
        result = parsedScore.result;
      } else if (resText && !isTime && resText.toLowerCase() !== 'results') {
        result = resText;
      }

      const tag = isDmtSubRow
        ? (lastDmtName || 'Dual Meet Tourn.')
        : (typeCode === 'dm' ? (venue.toLowerCase() === 'home' ? 'Home Dual' : 'Dual')
          : typeCode === 'dmt' ? 'Dual Meet Tourn.'
          : typeCode === 'tou' ? 'Tournament'
          : 'Event');

      schedule.push({
        date: isDatedRow ? dateText : lastDate,
        time: isTime ? resText : '',
        opponent,
        venue,
        type: venue.toLowerCase() === 'home' ? 'home' : (typeCode === 'dm' && !isDmtSubRow ? 'away' : 'tournament'),
        tag,
        isDmtSummary: typeCode === 'dmt',
        isDmtSubRow: Boolean(isDmtSubRow),
        status: result ? 'completed' : 'upcoming',
        result,
        teamScore,
        oppScore,
        boxScoreUrl: boxLink ? absolutizeCnyUrl(boxLink[1]) : (division === 'girls' ? GIRLS_URL : BOYS_URL)
      });
    }
  }

  // Fallback plain-text parser (supports mobile/desktop Select All -> Copy without needing Ctrl+U HTML!)
  if (!roster.length && !schedule.length) {
    const rawLines = String(html || '').replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter(Boolean);
    let txtLastDate = '';
    let txtLastVenue = '';
    let txtLastDmt = '';
    for (const line of rawLines) {
      // Split by tabs first, or 2+ spaces
      const cols = line.includes('\t')
        ? line.split('\t').map((c) => c.trim())
        : line.split(/\s{2,}/).map((c) => c.trim());

      // Pattern A: Roster line — "Last, First  11  12-4  126"
      if (cols.length >= 3 && /^[A-Za-z'\-\s]+,\s*[A-Za-z'\-\s\.]+$/.test(cols[0]) && /^(?:7|8|9|10|11|12)$/.test(cols[1]) && /^\d+\s*-\s*\d+$/.test(cols[2])) {
        roster.push({
          name: cols[0].replace(/\s+/g, ' ').trim(),
          grade: parseInt(cols[1], 10) || 10,
          weight: (cols[3] && /^\d{2,3}$/.test(cols[3])) ? cols[3] : '—',
          record: cols[2].replace(/\s+/g, ''),
          cnyUrl: ''
        });
        continue;
      }

      // Single-space roster fallback: "Pigeon, Aaliyah 9 14-2 114"
      const spRoster = line.match(/^([A-Za-z'\-]+(?:\s+[A-Za-z'\-]+)?,\s*[A-Za-z'\-]+(?:\s+[A-Za-z'\-]+)?)\s+(7|8|9|10|11|12)\s+(\d+-\d+)(?:\s+(\d{2,3}))?$/);
      if (spRoster) {
        roster.push({
          name: spRoster[1].trim(),
          grade: parseInt(spRoster[2], 10) || 10,
          weight: spRoster[4] || '—',
          record: spRoster[3],
          cnyUrl: ''
        });
        continue;
      }

      // Pattern B: Schedule line — "12/02  Albany  dm  Away  W 51-19"
      if (cols.length >= 2 && /^\d{1,2}\/\d{1,2}/.test(cols[0])) {
        const dateText = cols[0];
        const opponent = cols[1] || '';
        if (!opponent || /^(event|opponent)$/i.test(opponent)) continue;
        const maybeType = (cols[2] || '').toLowerCase();
        const hasType = /^(dm|dmt|tou|tr|inv)$/i.test(maybeType);
        const typeCode = hasType ? maybeType : 'dm';
        const venue = hasType ? (cols[3] || '') : (cols[2] || '');
        const resText = hasType ? (cols[4] || '') : (cols[3] || '');
        txtLastDate = dateText;
        txtLastVenue = venue;
        txtLastDmt = typeCode === 'dmt' ? opponent : '';

        const isTime = /^\d{1,2}:\d{2}/.test(resText);
        const parsedScore = parseScoreString(resText);
        let result = '', teamScore = '', oppScore = '';
        if (parsedScore) {
          teamScore = parsedScore.teamScore;
          oppScore = parsedScore.oppScore;
          result = parsedScore.result;
        } else if (resText && !isTime && !/^results$/i.test(resText)) {
          result = resText;
        }
        schedule.push({
          date: dateText,
          time: isTime ? resText : '',
          opponent,
          venue,
          type: venue.toLowerCase() === 'home' ? 'home' : (typeCode === 'dm' ? 'away' : 'tournament'),
          tag: typeCode === 'dmt' ? 'Dual Meet Tourn.' : (typeCode === 'tou' ? 'Tournament' : (venue.toLowerCase() === 'home' ? 'Home Dual' : 'Dual')),
          isDmtSummary: typeCode === 'dmt',
          isDmtSubRow: false,
          status: result ? 'completed' : 'upcoming',
          result,
          teamScore,
          oppScore,
          boxScoreUrl: division === 'girls' ? GIRLS_URL : BOYS_URL
        });
      }
    }
  }

  const completed = schedule.filter((s) => s.status === 'completed' && !s.isDmtSummary);
  const latestCompleted = completed.length ? completed[completed.length - 1] : null;

  return { teamRecord, latestCompleted, roster, schedule };
}

export async function fetchBothCnyTeams() {
  const [boysFetch, girlsFetch] = await Promise.all([
    fetchWithRetry(BOYS_URL),
    fetchWithRetry(GIRLS_URL)
  ]);
  let boys = null;
  let girls = null;
  try {
    if (boysFetch.ok) boys = parseTeamPage(boysFetch.html, 'varsity');
  } catch (err) {
    boysFetch.error = 'Parse error: ' + String(err && err.message ? err.message : err);
  }
  try {
    if (girlsFetch.ok) girls = parseTeamPage(girlsFetch.html, 'girls');
  } catch (err) {
    girlsFetch.error = 'Parse error: ' + String(err && err.message ? err.message : err);
  }
  return { boysFetch, girlsFetch, boys, girls };
}

function toLastFirst(fullName) {
  const clean = String(fullName || '').replace(/\s+/g, ' ').trim();
  if (!clean || clean.includes(',')) return clean;
  const parts = clean.split(' ');
  if (parts.length < 2) return clean;
  const last = parts.pop();
  return `${last}, ${parts.join(' ')}`;
}

export function parseDualMeetBoxScore(rawInput, division = 'boys', boxScoreUrl = '') {
  const isGirls = division === 'girls';
  const ourTeamRe = isGirls ? /(niskayuna|schenectady)/i : /schenectady/i;
  const text = String(rawInput || '')
    .replace(/<tr[^>]*>/gi, '\n')
    .replace(/<\/t[dh]>/gi, '  ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');

  const lines = text.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);

  // Extract date if present (e.g. "Thursday, December 10, 2026" or "12/10/26")
  let dateShort = '';
  const fullDateM = text.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),?\s+(\d{4})\b/i);
  if (fullDateM) {
    const months = {
      january: '01', february: '02', march: '03', april: '04',
      may: '05', june: '06', july: '07', august: '08',
      september: '09', october: '10', november: '11', december: '12'
    };
    const mm = months[fullDateM[1].toLowerCase()];
    const dd = Number(fullDateM[2]);
    const yyyy = Number(fullDateM[3]);
    const dateCheck = new Date(Date.UTC(yyyy, Number(mm) - 1, dd));
    if (dateCheck.getUTCFullYear() === yyyy && dateCheck.getUTCMonth() === Number(mm) - 1 && dateCheck.getUTCDate() === dd) {
      dateShort = `${mm}/${String(dd).padStart(2, '0')}/${String(yyyy).slice(-2)}`;
    }
  } else {
    const slashM = text.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{2,4})\b/);
    if (slashM) {
      const mm = Number(slashM[1]);
      const dd = Number(slashM[2]);
      const rawYear = Number(slashM[3]);
      const yyyy = slashM[3].length === 2 ? 2000 + rawYear : rawYear;
      const dateCheck = new Date(Date.UTC(yyyy, mm - 1, dd));
      if (mm >= 1 && mm <= 12 && dateCheck.getUTCFullYear() === yyyy && dateCheck.getUTCMonth() === mm - 1 && dateCheck.getUTCDate() === dd) {
        dateShort = `${String(mm).padStart(2, '0')}/${String(dd).padStart(2, '0')}/${String(yyyy).slice(-2)}`;
      }
    }
  }

  // Match bout lines like:
  // "103 Liam White (Saratoga Springs) pin Ritesh Lalman (Schenectady) 1:38"
  // "110 Aaron Thompson (Schenectady) fft"
  const boutRe = /^(?:•\s*)?(\d{2,3})\s+([A-Za-z'\-\.\s]+?)\s*\(([^)]+)\)\s+(pin|fall|tf|tech\.?\s*fall|md|maj\.?\s*dec\.?|dec|fft|forf\.?|forfeit|def|inj\.?\s*def\.?|dq)\b(.*)$/i;

  const bouts = [];
  let oppSchool = '';

  for (const line of lines) {
    const m = line.match(boutRe);
    if (!m) continue;
    const weight = m[1];
    const winnerName = m[2].trim();
    const winnerSchool = m[3].trim();
    const rawMethod = m[4].toLowerCase();
    const rest = (m[5] || '').trim();

    let method = 'DEC';
    if (/pin|fall/.test(rawMethod)) method = 'PIN';
    else if (/tf|tech/.test(rawMethod)) method = 'TF';
    else if (/md|maj/.test(rawMethod)) method = 'MD';
    else if (/fft|forf/.test(rawMethod)) method = 'FFT';
    else if (/def|inj/.test(rawMethod)) method = 'INJ';
    else if (/dq/.test(rawMethod)) method = 'DQ';

    let loserName = 'Forfeit';
    let loserSchool = '';
    let score = method === 'FFT' ? 'Forfeit' : '';

    if (method !== 'FFT') {
      const loserM = rest.match(/^([A-Za-z'\-\.\s]+?)\s*\(([^)]+)\)\s*(.*)$/);
      if (loserM) {
        loserName = loserM[1].trim();
        loserSchool = loserM[2].trim();
        score = (loserM[3] || '').trim();
      } else {
        score = rest;
      }
    }

    const weWon = ourTeamRe.test(winnerSchool);
    const weLost = ourTeamRe.test(loserSchool);
    if (!weWon && !weLost && method !== 'FFT') continue;

    if (weWon && loserSchool && !ourTeamRe.test(loserSchool)) oppSchool = oppSchool || loserSchool;
    if (!weWon && winnerSchool && !ourTeamRe.test(winnerSchool)) oppSchool = oppSchool || winnerSchool;

    bouts.push({
      division: isGirls ? 'girls' : 'varsity',
      wrestler: weWon ? toLastFirst(winnerName) : (weLost ? toLastFirst(loserName) : `Forfeit (${weight})`),
      date: dateShort || '',
      weight,
      result: weWon ? 'W' : 'L',
      opponent: weWon ? loserName : winnerName,
      school: weWon ? (loserSchool || oppSchool || 'Opponent') : winnerSchool,
      method,
      score: score || (method === 'FFT' ? 'Forfeit' : method),
      event: '',
      boxScoreUrl: boxScoreUrl || ''
    });
  }

  if (!bouts.length) return null;

  // Backfill opponent school and event label
  const finalOpp = oppSchool || 'Opponent';
  const eventSlug = (isGirls ? 'girls-' : 'boys-') + finalOpp.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 14) + '-' + (dateShort ? dateShort.replace(/\//g, '').slice(0, 4) : Date.now());
  for (const b of bouts) {
    if (!b.school || b.school === 'Opponent') b.school = finalOpp;
    b.eventId = eventSlug;
    b.event = `Dual Meet vs. ${finalOpp}`;
  }

  return {
    division,
    opponent: finalOpp,
    date: dateShort,
    eventId: eventSlug,
    boxScoreUrl: boxScoreUrl || '',
    bouts
  };
}
