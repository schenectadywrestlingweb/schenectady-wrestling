/**
 * Schenectady Patriots Wrestling — Persistent Cloud Vault & Scheduled Backup Store
 * Uses Netlify Blobs ("schenectady-vault") inside Netlify Functions v2 handlers,
 * backing up Donors/Pledges (with Business vs Individual privacy enforcement),
 * Live CNY Stats, Electric City Mat Club Alumni, 100-Mat-Hours Club, and
 * Pass-It-Down Wrestling Gear Exchange with up to 60 rolling backup snapshots
 * (30 full days of disaster recovery).
 */

import { getStore } from '@netlify/blobs';

const STORE_NAME = 'schenectady-vault';
const MAX_BACKUPS = 60;

export function getVaultStore() {
  try {
    return getStore(STORE_NAME);
  } catch {
    return null;
  }
}

export async function readJson(store, key, fallback) {
  if (!store) return fallback;
  try {
    const val = await store.get(key, { type: 'json' });
    return val !== null && val !== undefined ? val : fallback;
  } catch {
    return fallback;
  }
}

export async function writeJson(store, key, data) {
  if (!store) return false;
  try {
    await store.setJSON(key, data);
    return true;
  } catch {
    return false;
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
  const matches = Math.min(100, Math.max(1, parseInt(item.matches, 10) || 0));
  if (!wrestler || !matches) return null;
  const wins = Math.min(matches, Math.max(0, parseInt(item.wins, 10) || 0));
  const rawProv = String(item.provider || '').trim();
  const provider = VALID_OFFSEASON_PROVIDERS.includes(rawProv) ? rawProv : 'FloWrestling';
  const rawStyle = String(item.style || '').trim();
  const style = VALID_OFFSEASON_STYLES.includes(rawStyle) ? rawStyle : 'Freestyle';
  const year = String(item.year || new Date().getFullYear()).replace(/[^0-9]/g, '').slice(0, 4) || String(new Date().getFullYear());
  const rawUrl = String(item.eventUrl || '').trim().slice(0, 260);
  const eventUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : '';
  return {
    id: String(item.id || ('os_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))).slice(0, 64),
    wrestler,
    division: String(item.division || 'Boys Varsity/JV').slice(0, 40),
    year,
    provider,
    style,
    eventName: String(item.eventName || 'Off-Season Tournament').trim().slice(0, 120),
    matches,
    wins,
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
  const [donors, cnyLatest, backupIndex, alumni, matHours, gearExchange, offSeasonMatches] = await Promise.all([
    readJson(store, 'donors/ledger', { pending: [], approved: [], updatedAt: null }),
    readJson(store, 'cny/latest', null),
    readJson(store, 'backups/index', []),
    readJson(store, 'alumni/directory', []),
    readJson(store, 'mat-hours/entries', []),
    readJson(store, 'gear/exchange', []),
    readJson(store, 'offseason/matches', [])
  ]);
  return {
    donors: {
      pending: dedupeById(donors.pending, normalizePledge),
      approved: dedupeById(donors.approved, normalizePledge),
      updatedAt: donors.updatedAt || null
    },
    cnyLatest,
    backupIndex: Array.isArray(backupIndex) ? backupIndex : [],
    alumni: dedupeById(alumni, normalizeAlumni),
    matHours: dedupeById(matHours, normalizeMatHour),
    gearExchange: dedupeById(gearExchange, normalizeGearItem),
    offSeasonMatches: dedupeById(offSeasonMatches, normalizeOffSeasonMatch)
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

export function buildDonorsCsv(donors) {
  const rows = [['Status', 'Type', 'ID', 'Name', 'Amount ($)', 'Fund / Challenge', 'Frequency', 'Contact (Private unless Business Opt-In)', 'Public Contact?', 'Note', 'Submitted At', 'Approved At']];
  for (const d of (donors && donors.approved) || []) {
    rows.push(['Approved', d.donorType, d.id, d.name, d.amount, d.fund, d.freq, d.contact, d.showContactPublic ? 'Yes' : 'No', d.note, d.submittedAt, d.approvedAt]);
  }
  for (const d of (donors && donors.pending) || []) {
    rows.push(['Pending', d.donorType, d.id, d.name, d.amount, d.fund, d.freq, d.contact, d.showContactPublic ? 'Yes' : 'No', d.note, d.submittedAt, '']);
  }
  return rows
    .map((r) => r.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(','))
    .join('\n');
}

export function buildAlumniCsv(alumni) {
  const rows = [['Name', 'School', 'Grad Year', 'Weight Class', 'How They Can Help', 'Private Contact (Coach Only)', 'Note', 'Joined At']];
  for (const a of Array.isArray(alumni) ? alumni : []) {
    rows.push([a.name, a.school, a.gradYear, a.weightClass, (a.roles || []).join('; '), a.contact, a.note, a.createdAt]);
  }
  return rows
    .map((r) => r.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(','))
    .join('\n');
}

export function buildOffSeasonCsv(entries) {
  const rows = [['ID', 'Year', 'Wrestler', 'Division', 'Stat Provider', 'Style', 'Event Name', 'Matches', 'Wins', 'Event Link', 'Logged At']];
  for (const e of Array.isArray(entries) ? entries : []) {
    rows.push([e.id, e.year, e.wrestler, e.division, e.provider, e.style, e.eventName, e.matches, e.wins, e.eventUrl, e.createdAt]);
  }
  return rows
    .map((r) => r.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(','))
    .join('\n');
}

export function buildGearCsv(gearExchange) {
  const rows = [['ID', 'Category', 'Size', 'Condition', 'Notes', 'Private Family Name (Coach Only)', 'Private Contact (Coach Only)', 'Posted At']];
  for (const g of Array.isArray(gearExchange) ? gearExchange : []) {
    rows.push([g.id, g.category, g.size, g.condition, g.notes, g.donorName, g.donorContact, g.createdAt]);
  }
  return rows
    .map((r) => r.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(','))
    .join('\n');
}
