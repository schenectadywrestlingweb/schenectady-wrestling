/**
 * Schenectady Patriots Wrestling — Persistent Cloud Vault & Scheduled Backup Store
 * Uses Netlify Blobs ("schenectady-vault") inside Netlify Functions v2 handlers,
 * backing up Donors/Pledges (with Business vs Individual privacy enforcement),
 * Live CNY Stats, Electric City Mat Club Alumni, 100-Mat-Hours Club, and
 * Pass-It-Down Wrestling Gear Exchange with up to 60 rolling backup snapshots
 * (30 full days of disaster recovery).
 */

import { normalizeCompetitionPeriod, getCompetitionPeriodLabel } from './season-classification.mjs';

const STORE_NAME = 'schenectady-vault';
const MAX_BACKUPS = 60;

// Load the Netlify adapter only when a deployed function actually needs it.
// Keeping the adapter lazy lets the pure vault/CSV/security logic run in local
// regression tests without installing or mocking the hosting platform package.
let blobsModulePromise = null;
export async function getVaultStore() {
  try {
    blobsModulePromise ||= import('@netlify/blobs');
    const blobs = await blobsModulePromise;
    return blobs.getStore(STORE_NAME);
  } catch {
    return null;
  }
}

export class VaultStorageError extends Error {
  constructor(operation, key, cause) {
    super(`Vault ${operation} failed for ${key}.`);
    this.name = 'VaultStorageError';
    this.operation = operation;
    this.key = key;
    if (cause) this.cause = cause;
  }
}

export async function readJson(store, key, fallback) {
  if (!store) throw new VaultStorageError('read', key);
  try {
    const val = await store.get(key, { type: 'json' });
    return val !== null && val !== undefined ? val : fallback;
  } catch (error) {
    throw new VaultStorageError('read', key, error);
  }
}

export async function writeJson(store, key, data) {
  if (!store) throw new VaultStorageError('write', key);
  try {
    await store.setJSON(key, data);
    return true;
  } catch (error) {
    throw new VaultStorageError('write', key, error);
  }
}

export function detectDonorType(item) {
  if (item && (item.donorType === 'business' || item.donorType === 'individual')) {
    return item.donorType;
  }
  const text = (String(item && item.fund || '') + ' ' + String(item && item.name || '')).toLowerCase();
  if (/\b(business|sponsor|partner|legacy|llc|inc\.?|corp|company|auto|pizza|plumbing|roofing|dental|barber|gym|bank|realty|electric)\b/i.test(text)) {
    return 'business';
  }
  return 'individual';
}

export function normalizePledge(item) {
  if (!item || typeof item !== 'object') return null;
  const amount = Math.max(1, Math.min(1000000, Number(item.amount) || 0));
  const id = String(item.id || ('p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7))).slice(0, 64);
  const donorType = detectDonorType(item);
  // Strict privacy rule: ONLY businesses can opt in to public contact display
  const showContactPublic = donorType === 'business' && Boolean(item.showContactPublic);
  return {
    id,
    name: String(item.name || 'Schenectady Wrestling Supporter').trim().slice(0, 120),
    amount,
    donorType,
    fund: String(item.fund || 'Boys Varsity').trim().slice(0, 180),
    note: String(item.note || '').trim().slice(0, 300),
    contact: String(item.contact || '').trim().slice(0, 160),
    showContactPublic,
    freq: String(item.freq || 'One-Time').trim().slice(0, 40),
    submittedAt: String(item.submittedAt || new Date().toISOString()),
    approvedAt: item.approvedAt ? String(item.approvedAt) : ''
  };
}

export function sanitizePledgeForPublic(p) {
  const norm = normalizePledge(p);
  if (!norm) return null;
  // Strip private contact unless business explicitly opted in
  const pub = { ...norm };
  if (!(pub.donorType === 'business' && pub.showContactPublic)) {
    pub.contact = '';
    pub.showContactPublic = false;
  }
  // Also scrub any accidental "Contact: ..." suffix from individual Pin-a-Thon notes
  if (pub.donorType !== 'business' && pub.note) {
    pub.note = pub.note.replace(/\s*\|\s*Contact:.*$/i, '').replace(/^Contact:.*$/i, '').trim();
  }
  return pub;
}

/** Public GETs never expose pending pledges, private approved-pledge fields,
 * or backup metadata. Coach callers receive full records only after PIN check. */
export function projectCoachOnlyVaultCollections(state, coachAuthorized = false) {
  return {
    pendingPledges: coachAuthorized
      ? (state?.donors?.pending || []).map(normalizePledge).filter(Boolean)
      : [],
    approvedPledges: coachAuthorized
      ? (state?.donors?.approved || []).map(normalizePledge).filter(Boolean)
      : [],
    backups: coachAuthorized && Array.isArray(state?.backupIndex) ? state.backupIndex : []
  };
}

export function normalizeAlumni(item) {
  if (!item || typeof item !== 'object') return null;
  const name = String(item.name || '').trim().slice(0, 100);
  if (!name) return null;
  return {
    id: String(item.id || ('al_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))).slice(0, 64),
    name,
    school: String(item.school || 'Schenectady High').slice(0, 60),
    gradYear: String(item.gradYear || '').slice(0, 10),
    weightClass: String(item.weightClass || '').slice(0, 20),
    roles: Array.isArray(item.roles) ? item.roles.map((r) => String(r).slice(0, 40)).slice(0, 6) : [],
    contact: String(item.contact || '').slice(0, 120),
    note: String(item.note || '').slice(0, 220),
    createdAt: String(item.createdAt || new Date().toISOString())
  };
}

export function normalizeMatHour(item) {
  if (!item || typeof item !== 'object') return null;
  const wrestler = String(item.wrestler || '').trim().slice(0, 90);
  const hours = Math.min(24, Math.max(0.5, Number(item.hours) || 0));
  if (!wrestler || !hours) return null;
  return {
    id: String(item.id || ('mh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))).slice(0, 64),
    wrestler,
    division: String(item.division || 'Boys Varsity/JV').slice(0, 40),
    activity: String(item.activity || 'Club Practice').slice(0, 60),
    hours: Math.round(hours * 2) / 2,
    date: String(item.date || new Date().toISOString().slice(0, 10)).slice(0, 20),
    createdAt: String(item.createdAt || new Date().toISOString())
  };
}

const VALID_GEAR_CATEGORIES = ['Wrestling Shoes', 'Headgear', 'Kneepads & Gear'];
const VALID_GEAR_CONDITIONS = ['Like New', 'Good', 'Well-Used'];

export function normalizeGearItem(item) {
  if (!item || typeof item !== 'object') return null;
  const size = String(item.size || '').trim().slice(0, 50);
  if (!size) return null;
  const rawCat = String(item.category || '').trim();
  const category = VALID_GEAR_CATEGORIES.includes(rawCat) ? rawCat : 'Wrestling Shoes';
  const rawCond = String(item.condition || '').trim();
  const condition = VALID_GEAR_CONDITIONS.includes(rawCond) ? rawCond : 'Good';
  return {
    id: String(item.id || ('gr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))).slice(0, 64),
    category,
    size,
    condition,
    notes: String(item.notes || '').trim().slice(0, 220),
    donorName: String(item.donorName || '').trim().slice(0, 100),
    donorContact: String(item.donorContact || '').trim().slice(0, 140),
    createdAt: String(item.createdAt || new Date().toISOString())
  };
}

const VALID_OFFSEASON_PROVIDERS = ['FloWrestling', 'TrackWrestling', 'USA Bracketing', 'NY-USAW', 'Journeymen / Other'];
const VALID_OFFSEASON_STYLES = ['Freestyle', 'Greco-Roman', 'Folkstyle', 'All Styles'];

export function normalizeOffSeasonMatch(item) {
  if (!item || typeof item !== 'object') return null;
  const wrestler = String(item.wrestler || '').trim().slice(0, 90);
  const matches = Number(item.matches);
  const wins = Number(item.wins);
  const pinWins = Number(item.pinWins || 0);
  const techFallWins = Number(item.techFallWins || 0);
  const majorDecisionWins = Number(item.majorDecisionWins || 0);
  // Reject invalid score lines or impossible win-type subtotals rather than silently clamping.
  if (!wrestler || !Number.isInteger(matches) || matches < 1 || matches > 100 || !Number.isInteger(wins) || wins < 0 || wins > matches) return null;
  if (![pinWins, techFallWins, majorDecisionWins].every((n) => Number.isInteger(n) && n >= 0) || pinWins + techFallWins + majorDecisionWins > wins) return null;
  const rawProv = String(item.provider || '').trim();
  const provider = VALID_OFFSEASON_PROVIDERS.includes(rawProv) ? rawProv : 'FloWrestling';
  const rawStyle = String(item.style || 'Freestyle').trim();
  if (!VALID_OFFSEASON_STYLES.includes(rawStyle)) return null;
  const style = rawStyle;
  const yearText = String(item.year || new Date().getFullYear()).trim();
  const yearNum = Number(/^(?:19|20)\d{2}(?:[-–/](?:\d{2}|\d{4}))?$/.test(yearText) ? yearText.slice(0, 4) : NaN);
  if (!Number.isInteger(yearNum) || yearNum < 1990 || yearNum > new Date().getFullYear() + 1) return null;
  const year = String(yearNum);
  const rawUrl = String(item.eventUrl || '').trim().slice(0, 260);
  const eventUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : '';
  const allowedDivisions = ['Boys Varsity/JV', 'Girls Co-Op', 'Youth / Club', 'Alumni / Open'];
  const rawDivision = String(item.division || 'Boys Varsity/JV').trim();
  const division = allowedDivisions.includes(rawDivision) ? rawDivision : 'Boys Varsity/JV';
  const competitionPeriod = normalizeCompetitionPeriod({
    division,
    style,
    competitionPeriod: item.competitionPeriod
  });
  if (!competitionPeriod) return null;
  const rawEventDate = String(item.eventDate || '').trim();
  const parsedEventDate = /^\d{4}-\d{2}-\d{2}$/.test(rawEventDate) ? new Date(rawEventDate + 'T00:00:00Z') : null;
  const validEventDate = parsedEventDate && Number.isFinite(parsedEventDate.getTime()) && parsedEventDate.toISOString().slice(0, 10) === rawEventDate;
  if (rawEventDate && !validEventDate) return null;
  const eventDate = validEventDate ? rawEventDate : '';
  return {
    id: String(item.id || ('os_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64),
    wrestler,
    division,
    competitionPeriod,
    ageGroup: String(item.ageGroup || 'High School').trim().slice(0, 32),
    year,
    provider,
    style,
    eventName: String(item.eventName || 'Off-Season Tournament').trim().slice(0, 120),
    eventDate,
    weightClass: String(item.weightClass || '').trim().slice(0, 24),
    matches,
    wins,
    losses: matches - wins,
    pinWins,
    techFallWins,
    majorDecisionWins,
    placement: String(item.placement || '').trim().slice(0, 60),
    eventUrl,
    createdAt: String(item.createdAt || new Date().toISOString())
  };
}

export function sanitizeGearForPublic(item) {
  const norm = normalizeGearItem(item);
  if (!norm) return null;
  // Strict privacy: NEVER expose family name or contact info publicly
  const { donorName, donorContact, ...pub } = norm;
  return pub;
}

export function dedupeById(list, normalizer = normalizePledge) {
  const seen = new Set();
  const out = [];
  for (const raw of Array.isArray(list) ? list : []) {
    const norm = normalizer(raw);
    if (!norm) continue;
    const key = norm.id;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(norm);
  }
  return out;
}

export async function getVaultState(store) {
  const [donors, cnyLatest, backupIndex, alumni, matHours, gearExchange, offSeasonMatches, volunteers] = await Promise.all([
    readJson(store, 'donors/ledger', { pending: [], approved: [], updatedAt: null }),
    readJson(store, 'cny/latest', null),
    readJson(store, 'backups/index', []),
    readJson(store, 'alumni/directory', []),
    readJson(store, 'mat-hours/entries', []),
    readJson(store, 'gear/exchange', []),
    readJson(store, 'offseason/matches', []),
    readJson(store, 'volunteers/signups', [])
  ]);
  if (!donors || typeof donors !== 'object' || !Array.isArray(donors.pending) || !Array.isArray(donors.approved)) {
    throw new VaultStorageError('validate', 'donors/ledger');
  }
  const requiredCollections = [
    ['backups/index', backupIndex], ['alumni/directory', alumni], ['mat-hours/entries', matHours],
    ['gear/exchange', gearExchange], ['offseason/matches', offSeasonMatches], ['volunteers/signups', volunteers]
  ];
  for (const [key, value] of requiredCollections) {
    if (!Array.isArray(value)) throw new VaultStorageError('validate', key);
  }

  return {
    donors: {
      pending: dedupeById(donors.pending, normalizePledge),
      approved: dedupeById(donors.approved, normalizePledge),
      updatedAt: donors.updatedAt || null
    },
    cnyLatest,
    backupIndex,
    alumni: dedupeById(alumni, normalizeAlumni),
    matHours: dedupeById(matHours, normalizeMatHour),
    gearExchange: dedupeById(gearExchange, normalizeGearItem),
    offSeasonMatches: dedupeById(offSeasonMatches, normalizeOffSeasonMatch),
    volunteers
  };
}

export async function createFullBackupSnapshot(store, triggerSource, freshCny, extraMeta) {
  if (!store) {
    return { ok: false, error: 'Netlify Blobs store unavailable in this environment.' };
  }
  const now = new Date();
  const iso = now.toISOString();
  const stamp = iso.slice(0, 16).replace(/[:T]/g, '-');
  const backupKey = 'backups/snapshot-' + stamp;

  const state = await getVaultState(store);
  const cnySnapshot = freshCny || state.cnyLatest || null;

  const approvedTotal = state.donors.approved.reduce((s, d) => s + (Number(d.amount) || 0), 0);
  const pendingTotal = state.donors.pending.reduce((s, d) => s + (Number(d.amount) || 0), 0);

  const snapshot = {
    schemaVersion: 5,
    backupKey,
    createdAt: iso,
    trigger: triggerSource || 'manual',
    summary: {
      approvedCount: state.donors.approved.length,
      pendingCount: state.donors.pending.length,
      approvedTotal,
      pendingTotal,
      alumniCount: state.alumni.length,
      matHourEntries: state.matHours.length,
      gearExchangeCount: state.gearExchange.length,
      offSeasonMatchEntries: state.offSeasonMatches.length,
      volunteerCount: Array.isArray(state.volunteers) ? state.volunteers.length : 0,
      boysRecord: cnySnapshot && cnySnapshot.boys ? (cnySnapshot.boys.teamRecord || '') : '',
      girlsRecord: cnySnapshot && cnySnapshot.girls ? (cnySnapshot.girls.teamRecord || '') : '',
      boysRosterCount: cnySnapshot && cnySnapshot.boys && Array.isArray(cnySnapshot.boys.roster) ? cnySnapshot.boys.roster.length : 0,
      girlsRosterCount: cnySnapshot && cnySnapshot.girls && Array.isArray(cnySnapshot.girls.roster) ? cnySnapshot.girls.roster.length : 0
    },
    donors: state.donors,
    alumni: state.alumni,
    matHours: state.matHours,
    gearExchange: state.gearExchange,
    offSeasonMatches: state.offSeasonMatches,
    volunteers: Array.isArray(state.volunteers) ? state.volunteers : [],
    cnySnapshot,
    extraMeta: extraMeta || null
  };

  await writeJson(store, backupKey, snapshot);
  await writeJson(store, 'backups/latest', snapshot);

  const nextIndex = [
    {
      key: backupKey,
      createdAt: iso,
      trigger: snapshot.trigger,
      ...snapshot.summary
    },
    ...state.backupIndex.filter((b) => b && b.key !== backupKey)
  ];

  const pruned = nextIndex.slice(MAX_BACKUPS);
  const kept = nextIndex.slice(0, MAX_BACKUPS);
  await writeJson(store, 'backups/index', kept);

  for (const old of pruned) {
    try {
      if (old && old.key) await store.delete(old.key);
    } catch {
      // ignore cleanup failures
    }
  }

  return { ok: true, backupKey, createdAt: iso, summary: snapshot.summary, totalBackups: kept.length };
}

export function sanitizeCsvCell(value) {
  const text = String(value ?? '');
  // Excel/LibreOffice may evaluate cells beginning with formula sigils even when quoted.
  return /^[\u0000-\u0020\u00a0]*[=+\-@]/.test(text) ? "'" + text : text;
}

function csvCell(value) {
  return '"' + sanitizeCsvCell(value).replace(/"/g, '""') + '"';
}

function rowsToCsv(rows) {
  return rows.map((row) => row.map(csvCell).join(',')).join('\n');
}

export function buildDonorsCsv(donors) {
  const rows = [['Status', 'Type', 'ID', 'Name', 'Amount ($)', 'Fund / Challenge', 'Frequency', 'Contact (Private unless Business Opt-In)', 'Public Contact?', 'Note', 'Submitted At', 'Approved At']];
  for (const d of (donors && donors.approved) || []) {
    rows.push(['Approved', d.donorType, d.id, d.name, d.amount, d.fund, d.freq, d.contact, d.showContactPublic ? 'Yes' : 'No', d.note, d.submittedAt, d.approvedAt]);
  }
  for (const d of (donors && donors.pending) || []) {
    rows.push(['Pending', d.donorType, d.id, d.name, d.amount, d.fund, d.freq, d.contact, d.showContactPublic ? 'Yes' : 'No', d.note, d.submittedAt, '']);
  }
  return rowsToCsv(rows);
}

export function buildAlumniCsv(alumni) {
  const rows = [['Name', 'School', 'Grad Year', 'Weight Class', 'How They Can Help', 'Private Contact (Coach Only)', 'Note', 'Joined At']];
  for (const a of Array.isArray(alumni) ? alumni : []) {
    rows.push([a.name, a.school, a.gradYear, a.weightClass, (a.roles || []).join('; '), a.contact, a.note, a.createdAt]);
  }
  return rowsToCsv(rows);
}

export function buildOffSeasonCsv(entries) {
  const rows = [['ID', 'Year', 'Event Date', 'Wrestler', 'Program Division', 'Competition Period', 'Age Group', 'Stat Provider', 'Style', 'Event Name', 'Weight Class', 'Matches', 'Wins', 'Losses', 'Pin Wins', 'Technical Fall Wins', 'Major Decision Wins', 'Placement / Achievement', 'Event Link', 'Logged At']];
  for (const e of Array.isArray(entries) ? entries : []) {
    rows.push([e.id, e.year, e.eventDate, e.wrestler, e.division, getCompetitionPeriodLabel(e), e.ageGroup, e.provider, e.style, e.eventName, e.weightClass, e.matches, e.wins, e.losses, e.pinWins, e.techFallWins, e.majorDecisionWins, e.placement, e.eventUrl, e.createdAt]);
  }
  return rowsToCsv(rows);
}

export function buildGearCsv(gearExchange) {
  const rows = [['ID', 'Category', 'Size', 'Condition', 'Notes', 'Private Family Name (Coach Only)', 'Private Contact (Coach Only)', 'Posted At']];
  for (const g of Array.isArray(gearExchange) ? gearExchange : []) {
    rows.push([g.id, g.category, g.size, g.condition, g.notes, g.donorName, g.donorContact, g.createdAt]);
  }
  return rowsToCsv(rows);
}
