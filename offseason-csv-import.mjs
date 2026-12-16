/**
 * Coach-authorized CSV / TSV import for year-round event summaries.
 * Unlike the bout-level school-season importer, this stores one athlete/event
 * W-L summary. Girls freestyle period classification is explicit and guarded.
 */
import { parseDelimited } from './match-csv-import.mjs';

const DIVISIONS = new Map([
  ['boys', 'Boys Varsity/JV'], ['boys varsity', 'Boys Varsity/JV'],
  ['boys jv', 'Boys Varsity/JV'], ['boys varsity/jv', 'Boys Varsity/JV'],
  ['varsity', 'Boys Varsity/JV'], ['jv', 'Boys Varsity/JV'],
  ['girls', 'Girls Co-Op'], ['girls co-op', 'Girls Co-Op'], ['girls coop', 'Girls Co-Op'],
  ['youth', 'Youth / Club'], ['youth / club', 'Youth / Club'], ['club', 'Youth / Club'],
  ['alumni', 'Alumni / Open'], ['open', 'Alumni / Open'], ['alumni / open', 'Alumni / Open']
]);
const STYLES = new Map([
  ['freestyle', 'Freestyle'], ['fs', 'Freestyle'],
  ['greco', 'Greco-Roman'], ['greco roman', 'Greco-Roman'], ['greco-roman', 'Greco-Roman'],
  ['folkstyle', 'Folkstyle'], ['folk', 'Folkstyle'], ['all styles', 'All Styles'], ['all', 'All Styles']
]);
const PROVIDERS = new Map([
  ['flowrestling', 'FloWrestling'], ['flo', 'FloWrestling'],
  ['trackwrestling', 'TrackWrestling'], ['track wrestling', 'TrackWrestling'],
  ['usa bracketing', 'USA Bracketing'], ['usabracketing', 'USA Bracketing'],
  ['ny-usaw', 'NY-USAW'], ['nyusaw', 'NY-USAW'],
  ['journeymen / other', 'Journeymen / Other'], ['other', 'Journeymen / Other'], ['journeymen', 'Journeymen / Other']
]);

function key(value) { return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
function parseInteger(value, fallback) {
  const raw = String(value == null ? '' : value).trim();
  if (!raw) return fallback;
  if (!/^\d+$/.test(raw)) return NaN;
  return Number(raw);
}
function parseYear(value, eventDate) {
  const raw = String(value || '').trim();
  if (/^(?:19|20)\d{2}$/.test(raw)) return Number(raw);
  if (!raw && eventDate) return Number(eventDate.slice(0, 4));
  return NaN;
}
function parseEventDate(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  let parts = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  let year, month, day;
  if (parts) {
    year = Number(parts[1]); month = Number(parts[2]); day = Number(parts[3]);
  } else {
    parts = raw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
    if (!parts) return null;
    month = Number(parts[1]); day = Number(parts[2]); year = Number(parts[3]);
    if (parts[3].length === 2) year += year >= 70 ? 1900 : 2000;
  }
  if (year < 1990 || year > new Date().getFullYear() + 1 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
function safeUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return /^https?:$/.test(url.protocol) ? url.toString().slice(0, 260) : '';
  } catch { return ''; }
}
function slugHash(parts) {
  const raw = parts.map((part) => String(part || '').toLowerCase().trim()).join('|');
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return 'os_' + (hash >>> 0).toString(36);
}

export function parseOffseasonCsv(text, options = {}) {
  const maxRows = Math.min(1000, Math.max(1, Number(options.maxRows) || 500));
  const rows = parseDelimited(text);
  if (rows.length < 2) return { entries: [], rejected: [{ row: 1, reason: 'A header row and at least one event row are required.' }] };

  const headers = rows[0].map(key);
  const aliases = {
    wrestler: ['wrestler', 'athlete', 'name', 'patriot'],
    division: ['division', 'program', 'team', 'level'],
    year: ['year', 'season', 'competitionyear'],
    style: ['style', 'wrestlingstyle'],
    event: ['event', 'eventname', 'tournament', 'tournamentname'],
    ageGroup: ['agegroup', 'age', 'divisionage'],
    matches: ['matches', 'matchcount', 'boutcount'],
    wins: ['wins', 'win', 'victories'],
    losses: ['losses', 'loss'],
    record: ['record', 'wl', 'winloss'],
    period: ['period', 'competitionperiod', 'category'],
    provider: ['provider', 'source', 'resultsource'],
    eventDate: ['eventdate', 'date'],
    weightClass: ['weight', 'weightclass', 'class'],
    pinWins: ['pinwins', 'pins', 'fallwins'],
    techFallWins: ['techfallwins', 'techwins', 'tfwins'],
    majorDecisionWins: ['majordecisionwins', 'majorwins', 'mdwins'],
    placement: ['placement', 'place', 'honor', 'result'],
    eventUrl: ['eventurl', 'sourceurl', 'url', 'bracketurl', 'resulturl']
  };
  const indexes = {};
  for (const [field, names] of Object.entries(aliases)) indexes[field] = headers.findIndex((header) => names.includes(header));

  const required = ['wrestler', 'division', 'style', 'event'];
  const missing = required.filter((field) => indexes[field] < 0);
  if (indexes.matches < 0 && indexes.record < 0) missing.push('matches or record');
  if (indexes.wins < 0 && indexes.record < 0) missing.push('wins or record');
  if (missing.length) return { entries: [], rejected: [{ row: 1, reason: `Missing required columns: ${missing.join(', ')}.` }] };

  const entries = [];
  const rejected = [];
  rows.slice(1, maxRows + 1).forEach((cells, index) => {
    const rowNumber = index + 2;
    const get = (field) => indexes[field] >= 0 ? String(cells[indexes[field]] || '').trim() : '';
    const wrestler = get('wrestler').slice(0, 90);
    const division = DIVISIONS.get(get('division').toLowerCase());
    const style = STYLES.get(get('style').toLowerCase());
    const eventName = get('event').slice(0, 120);
    const eventDate = parseEventDate(get('eventDate'));
    const year = parseYear(get('year'), eventDate);
    let matches = parseInteger(get('matches'), NaN);
    let wins = parseInteger(get('wins'), NaN);
    const record = get('record').match(/^(\d{1,3})\s*[-–]\s*(\d{1,3})$/);
    if (record) {
      if (!Number.isFinite(wins)) wins = Number(record[1]);
      if (!Number.isFinite(matches)) matches = Number(record[1]) + Number(record[2]);
    }
    const losses = parseInteger(get('losses'), Number.isFinite(matches) && Number.isFinite(wins) ? matches - wins : NaN);
    const rawPeriod = get('period').toLowerCase().replace(/\s+/g, ' ').trim();
    const isGirlsFreestyle = division === 'Girls Co-Op' && style === 'Freestyle';
    const competitionPeriod = /in[ -]?season|girls in-season/i.test(rawPeriod)
      ? 'in-season'
      : (/off[ -]?season|girls off-season/i.test(rawPeriod) ? 'off-season' : (isGirlsFreestyle ? '' : 'off-season'));
    const provider = PROVIDERS.get(get('provider').toLowerCase()) || 'Journeymen / Other';
    const ageGroup = (get('ageGroup') || 'High School').slice(0, 32);
    const weightClass = get('weightClass').replace(/\s*(lbs?|pounds?)\.?$/i, '').trim().slice(0, 24);
    const pinWins = parseInteger(get('pinWins'), 0);
    const techFallWins = parseInteger(get('techFallWins'), 0);
    const majorDecisionWins = parseInteger(get('majorDecisionWins'), 0);
    const placement = get('placement').slice(0, 60);
    const eventUrl = safeUrl(get('eventUrl'));

    const problems = [];
    if (!wrestler) problems.push('wrestler is missing');
    if (!division) problems.push('division must be boys, girls, youth/club, or alumni/open');
    if (!style) problems.push('style must be Freestyle, Greco-Roman, Folkstyle, or All Styles');
    if (!eventName) problems.push('event name is missing');
    if (!Number.isInteger(year) || year < 1990 || year > new Date().getFullYear() + 1) problems.push('year must be a valid four-digit competition year');
    if (!Number.isInteger(matches) || matches < 1 || matches > 100) problems.push('matches must be between 1 and 100');
    if (!Number.isInteger(wins) || wins < 0 || wins > matches) problems.push('wins must be between 0 and matches');
    if (!Number.isInteger(losses) || losses !== matches - wins) problems.push('losses must equal matches minus wins');
    if (![pinWins, techFallWins, majorDecisionWins].every((n) => Number.isInteger(n) && n >= 0)) problems.push('win-type counts must be nonnegative whole numbers');
    if (pinWins + techFallWins + majorDecisionWins > wins) problems.push('pin, tech-fall, and major-decision wins cannot exceed total wins');
    if (eventDate === null) problems.push('event date is invalid; use YYYY-MM-DD or MM/DD/YYYY');
    if (isGirlsFreestyle && !competitionPeriod) {
      problems.push('period is required for Girls Co-Op Freestyle; specify in-season or off-season');
    }
    if (competitionPeriod === 'in-season' && !isGirlsFreestyle) {
      problems.push('only Girls Co-Op Freestyle can be categorized as in-season');
    }
    if (rawPeriod && !/^(?:off[ -]?season|in[ -]?season|girls in-season freestyle|girls off-season freestyle)$/i.test(rawPeriod)) {
      problems.push('period must be off-season or in-season');
    }
    if (problems.length) {
      rejected.push({ row: rowNumber, reason: problems.join('; ') });
      return;
    }

    const entry = {
      wrestler, division, year: String(year), style, eventName,
      competitionPeriod, ageGroup, provider,
      matches, wins, losses, pinWins, techFallWins, majorDecisionWins,
      placement, weightClass, eventDate: eventDate || '', eventUrl
    };
    entry.id = slugHash([entry.wrestler, entry.division, entry.year, entry.ageGroup, entry.style, entry.competitionPeriod, entry.eventName]);
    entries.push(entry);
  });
  if (rows.length - 1 > maxRows) rejected.push({ row: maxRows + 2, reason: `Import limit is ${maxRows} event rows per upload.` });
  return { entries, rejected };
}

export function mergeOffseasonEntries(existing, incoming) {
  const seen = new Set();
  const merged = [];
  let duplicates = 0;
  for (const item of [...(Array.isArray(incoming) ? incoming : []), ...(Array.isArray(existing) ? existing : [])]) {
    if (!item || !item.id || !item.wrestler || !item.eventName) continue;
    if (seen.has(item.id)) { duplicates += 1; continue; }
    seen.add(item.id);
    merged.push(item);
  }
  return { entries: merged.slice(0, 2000), duplicates };
}
