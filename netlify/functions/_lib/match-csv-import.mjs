/**
 * Parses coach-supplied CSV / TSV rows exported from an authorized, publicly
 * accessible wrestling report. These rows are school-season folkstyle matches;
 * off-season and girls freestyle period entries remain in the existing separate
 * competition ledger so the totals are never silently mixed.
 */

export function parseDelimited(text) {
  const firstLine = String(text || '').split(/\r?\n/, 1)[0] || '';
  const delimiter = (firstLine.match(/\t/g) || []).length > (firstLine.match(/,/g) || []).length ? '\t' : ',';
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const input = String(text || '').replace(/^\uFEFF/, '');

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (quoted) {
      if (char === '"' && input[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === delimiter) {
      row.push(cell.trim());
      cell = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && input[i + 1] === '\n') i += 1;
      row.push(cell.trim());
      cell = '';
      if (row.some((value) => value !== '')) rows.push(row);
      row = [];
    } else {
      cell += char;
    }
  }
  row.push(cell.trim());
  if (row.some((value) => value !== '')) rows.push(row);
  return rows;
}

function headerKey(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function parseMatchDate(value) {
  const raw = String(value || '').trim();
  let match = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (year < 1990 || year > new Date().getFullYear() + 1 || month < 1 || month > 12 || day < 1 || day > 31) return '';
    const actual = new Date(year, month - 1, day);
    if (actual.getFullYear() !== year || actual.getMonth() !== month - 1 || actual.getDate() !== day) return '';
    return `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/${String(year).slice(-2)}`;
  }
  match = raw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
  if (match) {
    let year = Number(match[3]);
    if (match[3].length === 2) year += year >= 70 ? 1900 : 2000;
    if (year < 1990 || year > new Date().getFullYear() + 1) return '';
    const month = Number(match[1]);
    const day = Number(match[2]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return '';
    const actual = new Date(year, month - 1, day);
    if (actual.getFullYear() !== year || actual.getMonth() !== month - 1 || actual.getDate() !== day) return '';
    return `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/${String(year).slice(-2)}`;
  }
  return '';
}

function normalizeDivision(value) {
  const raw = String(value || '').toLowerCase();
  if (/girls|female|women|niskayuna/.test(raw)) return 'girls';
  if (/\bjv\b|junior\s+varsity/.test(raw)) return 'jv';
  if (/boys|varsity|schenectady|patriots/.test(raw)) return 'varsity';
  return '';
}

function normalizeResult(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (/^(w|win|won|1|true)$/.test(raw) || /^w\b/.test(raw)) return 'W';
  if (/^(l|loss|lost|0|false)$/.test(raw) || /^l\b/.test(raw)) return 'L';
  return '';
}

function normalizeMethod(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (!raw) return 'DEC';
  if (/pin|fall/.test(raw)) return 'PIN';
  if (/tech|\btf\b/.test(raw)) return 'TF';
  if (/major|\bmd\b/.test(raw)) return 'MD';
  if (/forfeit|\bfft\b/.test(raw)) return 'FFT';
  if (/injur|\binj\b/.test(raw)) return 'INJ';
  if (/disqual|\bdq\b/.test(raw)) return 'DQ';
  if (/decision|\bdec\b/.test(raw)) return 'DEC';
  return 'DEC';
}

function safeUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return /^https?:$/.test(url.protocol) ? url.toString().slice(0, 500) : '';
  } catch {
    return '';
  }
}

function slug(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 36);
}

export function matchRowKey(match) {
  return [
    match.division || '', match.date || '', match.weight || '',
    String(match.wrestler || '').toLowerCase().replace(/\s+/g, ' ').trim(),
    String(match.opponent || '').toLowerCase().replace(/\s+/g, ' ').trim()
  ].join('|');
}

export function parseMatchCsv(text, options = {}) {
  const maxRows = Math.min(1000, Math.max(1, Number(options.maxRows) || 500));
  const rawRows = parseDelimited(text);
  if (rawRows.length < 2) return { matches: [], rejected: [{ row: 1, reason: 'A header row and at least one match row are required.' }] };

  const headers = rawRows[0].map(headerKey);
  const aliases = {
    date: ['date', 'matchdate', 'eventdate'],
    division: ['division', 'team', 'program', 'level'],
    wrestler: ['wrestler', 'athlete', 'name', 'patriot', 'ourwrestler'],
    opponent: ['opponent', 'opponentname', 'opponentwrestler'],
    result: ['result', 'wl', 'winloss', 'outcome'],
    weight: ['weight', 'weightclass', 'class'],
    method: ['method', 'winmethod', 'falltype'],
    score: ['score', 'matchscore', 'time'],
    event: ['event', 'eventname', 'tournament', 'tournamentname'],
    sourceUrl: ['sourceurl', 'url', 'resulturl', 'bracketurl'],
    opponentSchool: ['opponentschool', 'school', 'teamname'],
    style: ['style', 'wrestlingstyle', 'competitionstyle']
  };
  const indexes = {};
  for (const [field, names] of Object.entries(aliases)) {
    indexes[field] = headers.findIndex((header) => names.includes(header));
  }

  const missing = ['date', 'division', 'wrestler', 'opponent', 'result', 'weight'].filter((field) => indexes[field] < 0);
  if (missing.length) return { matches: [], rejected: [{ row: 1, reason: `Missing required columns: ${missing.join(', ')}.` }] };

  const matches = [];
  const rejected = [];
  const dataRows = rawRows.slice(1, maxRows + 1);
  dataRows.forEach((cells, index) => {
    const rowNumber = index + 2;
    const value = (field) => indexes[field] >= 0 ? String(cells[indexes[field]] || '').trim() : '';
    const date = parseMatchDate(value('date'));
    const division = normalizeDivision(value('division'));
    const wrestler = value('wrestler').slice(0, 90);
    const opponent = value('opponent').slice(0, 90);
    const result = normalizeResult(value('result'));
    const weight = value('weight').replace(/\s*(lbs?|pounds?)\.?$/i, '').trim().slice(0, 16);

    const problems = [];
    if (!date) problems.push('date must include month, day, and year');
    if (!division) problems.push('division must be boys varsity, boys JV, or girls');
    if (!wrestler) problems.push('wrestler is missing');
    if (!opponent) problems.push('opponent is missing');
    if (!result) problems.push('result must be W/Win or L/Loss');
    if (!weight) problems.push('weight is missing');
    if (problems.length) {
      rejected.push({ row: rowNumber, reason: problems.join('; ') });
      return;
    }

    const event = (value('event') || 'Imported School-Season Event').slice(0, 120);
    const style = value('style');
    if (/freestyle|greco[\s-]?roman/i.test(style) || /freestyle|greco[\s-]?roman/i.test(event)) {
      rejected.push({ row: rowNumber, reason: 'Freestyle / Greco results do not belong in the school-season folkstyle match ledger. Use the dedicated competition-period entry so Girls In-Season and Off-Season Freestyle stay separate.' });
      return;
    }
    if (style && !/folkstyle/i.test(style)) {
      rejected.push({ row: rowNumber, reason: 'This importer accepts school-season folkstyle rows only.' });
      return;
    }
    const matchDateKey = date.replace(/\//g, '');
    const eventId = `${division}-${slug(event) || 'event'}-${matchDateKey}`;
    matches.push({
      eventId,
      division,
      wrestler,
      date,
      weight,
      result,
      opponent,
      school: value('opponentSchool').slice(0, 100) || 'Opponent',
      method: normalizeMethod(value('method')),
      score: value('score').slice(0, 30),
      event,
      boxScoreUrl: safeUrl(value('sourceUrl')),
      importedFrom: 'coach-authorized-csv'
    });
  });

  if (rawRows.length - 1 > maxRows) rejected.push({ row: maxRows + 2, reason: `Import limit is ${maxRows} match rows per upload.` });
  return { matches, rejected };
}

export function mergeImportedMatches(existing, incoming) {
  const merged = [];
  const seen = new Set();
  let duplicates = 0;
  for (const item of [...(Array.isArray(incoming) ? incoming : []), ...(Array.isArray(existing) ? existing : [])]) {
    if (!item || !item.wrestler || !item.opponent || !item.result) continue;
    const key = matchRowKey(item);
    if (seen.has(key)) {
      duplicates += 1;
      continue;
    }
    seen.add(key);
    merged.push(item);
  }
  return { matches: merged.slice(0, 3000), duplicates };
}
