/**
 * Schenectady Patriots Wrestling — Persistent Cloud Vault & Backup API (/api/vault)
 * Enforces strict privacy: individual contact info is NEVER exposed in public GET responses;
 * business contact info is ONLY shown publicly when donorType === 'business' && showContactPublic === true;
 * Pass-It-Down Gear Exchange strips donor names and contact info from all public responses.
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import {
  getVaultStore,
  getVaultState,
  readJson,
  writeJson,
  normalizePledge,
  sanitizePledgeForPublic,
  normalizeAlumni,
  normalizeMatHour,
  normalizeGearItem,
  sanitizeGearForPublic,
  dedupeById,
  createFullBackupSnapshot,
  buildDonorsCsv,
  buildAlumniCsv,
  buildGearCsv
} from './_lib/vault-store.mjs';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Coach-Pin'
};

function jsonRes(obj, status = 200, cacheHeaders = null) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      ...(cacheHeaders || { 'Cache-Control': 'no-store' })
    }
  });
}

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers: CORS_HEADERS });
  }

  const store = getVaultStore();
  if (!store) {
    return jsonRes({
      ok: false,
      storageMode: 'local-only',
      error: 'Netlify Blobs unavailable (local preview). Deploy via GitHub to Netlify to activate cloud vault & 12-hour backups.'
    }, 200);
  }

  const url = new URL(req.url);

  if (req.method === 'GET') {
    const downloadKey = url.searchParams.get('download');
    if (downloadKey) {
      const targetKey = downloadKey === 'latest' ? 'backups/latest' : downloadKey;
      if (!targetKey.startsWith('backups/')) return jsonRes({ ok: false, error: 'Invalid backup key' }, 400);
      const snap = await readJson(store, targetKey, null);
      if (!snap) return jsonRes({ ok: false, error: 'Backup snapshot not found' }, 404);
      const fname = targetKey.replace('backups/', 'schenectady-wrestling-') + '.json';
      return new Response(JSON.stringify(snap, null, 2), {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': `attachment; filename="${fname}"`,
          'Cache-Control': 'no-store'
        }
      });
    }

    const state = await getVaultState(store);
    const fmt = url.searchParams.get('format');

    if (fmt === 'csv') {
      const csv = buildDonorsCsv(state.donors);
      const fname = `schenectady-wrestling-donors-${new Date().toISOString().slice(0, 10)}.csv`;
      return new Response(csv, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${fname}"`,
          'Cache-Control': 'no-store'
        }
      });
    }

    if (fmt === 'alumni_csv') {
      const csv = buildAlumniCsv(state.alumni);
      const fname = `electric-city-mat-club-alumni-${new Date().toISOString().slice(0, 10)}.csv`;
      return new Response(csv, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${fname}"`,
          'Cache-Control': 'no-store'
        }
      });
    }

    if (fmt === 'gear_csv') {
      const csv = buildGearCsv(state.gearExchange);
      const fname = `schenectady-wrestling-gear-exchange-${new Date().toISOString().slice(0, 10)}.csv`;
      return new Response(csv, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${fname}"`,
          'Cache-Control': 'no-store'
        }
      });
    }

    const publicAlumni = state.alumni.map(({ contact, ...pub }) => pub);
    const publicApproved = state.donors.approved.map(sanitizePledgeForPublic).filter(Boolean);
    const publicPending = state.donors.pending.map(sanitizePledgeForPublic).filter(Boolean);
    const publicGear = state.gearExchange.map(sanitizeGearForPublic).filter(Boolean);

    const isFresh = url.searchParams.get('fresh') === '1';
    const publicCache = isFresh
      ? { 'Cache-Control': 'no-store' }
      : {
          'Cache-Control': 'public, max-age=120, stale-while-revalidate=300',
          'Netlify-CDN-Cache-Control': 'public, durable, max-age=300, stale-while-revalidate=900'
        };
    return jsonRes({
      ok: true,
      storageMode: 'netlify-blobs',
      pendingPledges: publicPending,
      approvedPledges: publicApproved,
      donorsUpdatedAt: state.donors.updatedAt,
      alumni: publicAlumni,
      matHours: state.matHours,
      gearExchange: publicGear,
      cnySyncedAt: state.cnyLatest ? state.cnyLatest.syncedAt : null,
      backups: state.backupIndex,
      lastBackupAt: state.backupIndex.length ? state.backupIndex[0].createdAt : null
    }, 200, publicCache);
  }

  if (req.method === 'POST') {
    let body = {};
    try {
      body = await req.json();
    } catch {
      return jsonRes({ ok: false, error: 'Invalid JSON body' }, 400);
    }

    const action = String(body.action || '');
    const state = await getVaultState(store);
    const nowIso = new Date().toISOString();

    if (action === 'add_pledge') {
      const pledge = normalizePledge(body.pledge);
      if (!pledge) return jsonRes({ ok: false, error: 'Invalid pledge payload' }, 400);
      const nextPending = dedupeById([pledge, ...state.donors.pending], normalizePledge);
      await writeJson(store, 'donors/ledger', { pending: nextPending, approved: state.donors.approved, updatedAt: nowIso });
      return jsonRes({ ok: true, action, pledge: sanitizePledgeForPublic(pledge), pendingCount: nextPending.length });
    }

    if (action === 'approve_pledge') {
      const id = String(body.id || '');
      const idx = state.donors.pending.findIndex((p) => p.id === id);
      if (idx === -1) return jsonRes({ ok: false, error: 'Pending pledge not found' }, 404);
      const [item] = state.donors.pending.splice(idx, 1);
      item.approvedAt = nowIso;
      const nextApproved = dedupeById([...state.donors.approved, item], normalizePledge);
      await writeJson(store, 'donors/ledger', { pending: state.donors.pending, approved: nextApproved, updatedAt: nowIso });
      return jsonRes({ ok: true, action, item: sanitizePledgeForPublic(item), approvedCount: nextApproved.length, pendingCount: state.donors.pending.length });
    }

    if (action === 'decline_pledge') {
      const id = String(body.id || '');
      const nextPending = state.donors.pending.filter((p) => p.id !== id);
      await writeJson(store, 'donors/ledger', { pending: nextPending, approved: state.donors.approved, updatedAt: nowIso });
      return jsonRes({ ok: true, action, pendingCount: nextPending.length });
    }

    if (action === 'remove_approved') {
      const id = String(body.id || '');
      const idx = typeof body.idx === 'number' ? body.idx : -1;
      let nextApproved = state.donors.approved;
      if (id) nextApproved = nextApproved.filter((a) => a.id !== id);
      else if (idx >= 0 && idx < nextApproved.length) nextApproved = nextApproved.filter((_, i) => i !== idx);
      await writeJson(store, 'donors/ledger', { pending: state.donors.pending, approved: nextApproved, updatedAt: nowIso });
      return jsonRes({ ok: true, action, approvedCount: nextApproved.length });
    }

    if (action === 'sync_donors') {
      const mergedPending = dedupeById([...(body.pendingPledges || []), ...state.donors.pending], normalizePledge);
      const mergedApproved = dedupeById([...(body.approvedPledges || []), ...state.donors.approved], normalizePledge);
      await writeJson(store, 'donors/ledger', { pending: mergedPending, approved: mergedApproved, updatedAt: nowIso });
      return jsonRes({
        ok: true,
        action,
        pendingPledges: mergedPending.map(sanitizePledgeForPublic),
        approvedPledges: mergedApproved.map(sanitizePledgeForPublic)
      });
    }

    if (action === 'add_alumni') {
      const entry = normalizeAlumni(body.alumni);
      if (!entry) return jsonRes({ ok: false, error: 'Name is required' }, 400);
      const nextAlumni = dedupeById([entry, ...state.alumni], normalizeAlumni);
      await writeJson(store, 'alumni/directory', nextAlumni);
      const { contact, ...pubEntry } = entry;
      return jsonRes({ ok: true, action, alumni: pubEntry, totalAlumni: nextAlumni.length });
    }

    if (action === 'log_mat_hours') {
      const entry = normalizeMatHour(body.entry);
      if (!entry) return jsonRes({ ok: false, error: 'Wrestler name and valid hours required' }, 400);
      const nextEntries = dedupeById([entry, ...state.matHours], normalizeMatHour);
      await writeJson(store, 'mat-hours/entries', nextEntries);
      return jsonRes({ ok: true, action, entry, totalEntries: nextEntries.length });
    }

    if (action === 'add_gear_item') {
      const item = normalizeGearItem(body.item);
      if (!item) return jsonRes({ ok: false, error: 'Gear size is required' }, 400);
      const nextGear = dedupeById([item, ...state.gearExchange], normalizeGearItem);
      await writeJson(store, 'gear/exchange', nextGear);
      return jsonRes({ ok: true, action, item: sanitizeGearForPublic(item), totalGear: nextGear.length });
    }

    if (action === 'remove_gear_item') {
      const id = String(body.id || '');
      if (!id) return jsonRes({ ok: false, error: 'Gear item ID is required' }, 400);
      const nextGear = state.gearExchange.filter((g) => g.id !== id);
      await writeJson(store, 'gear/exchange', nextGear);
      return jsonRes({ ok: true, action, totalGear: nextGear.length });
    }

    if (action === 'backup_now') {
      let freshCny = null;
      try {
        const { boys, girls } = await fetchBothCnyTeams();
        if (boys || girls) {
          freshCny = {
            boys: boys || (state.cnyLatest && state.cnyLatest.boys) || null,
            girls: girls || (state.cnyLatest && state.cnyLatest.girls) || null,
            syncedAt: nowIso,
            source: 'manual-backup'
          };
          await writeJson(store, 'cny/latest', freshCny);
        }
      } catch {
        // Fallback to existing cnyLatest
      }
      const res = await createFullBackupSnapshot(store, 'coach-manual', freshCny, body.extraMeta || null);
      return jsonRes(res);
    }

    if (action === 'restore_backup') {
      const targetKey = String(body.backupKey || 'backups/latest');
      if (!targetKey.startsWith('backups/')) return jsonRes({ ok: false, error: 'Invalid backup key' }, 400);
      const snap = await readJson(store, targetKey, null);
      if (!snap || !snap.donors) return jsonRes({ ok: false, error: 'Backup snapshot not found or incomplete' }, 404);

      await createFullBackupSnapshot(store, 'pre-restore-safety', state.cnyLatest, { restoringFrom: targetKey });

      const restoredDonors = {
        pending: dedupeById(snap.donors.pending, normalizePledge),
        approved: dedupeById(snap.donors.approved, normalizePledge),
        updatedAt: nowIso
      };
      await writeJson(store, 'donors/ledger', restoredDonors);
      if (Array.isArray(snap.alumni)) await writeJson(store, 'alumni/directory', dedupeById(snap.alumni, normalizeAlumni));
      if (Array.isArray(snap.matHours)) await writeJson(store, 'mat-hours/entries', dedupeById(snap.matHours, normalizeMatHour));
      if (Array.isArray(snap.gearExchange)) await writeJson(store, 'gear/exchange', dedupeById(snap.gearExchange, normalizeGearItem));
      if (snap.cnySnapshot) await writeJson(store, 'cny/latest', snap.cnySnapshot);

      return jsonRes({
        ok: true,
        action,
        restoredFrom: targetKey,
        pendingPledges: restoredDonors.pending.map(sanitizePledgeForPublic),
        approvedPledges: restoredDonors.approved.map(sanitizePledgeForPublic),
        alumni: (snap.alumni || []).map(({ contact, ...pub }) => pub),
        matHours: snap.matHours || [],
        gearExchange: (snap.gearExchange || []).map(sanitizeGearForPublic).filter(Boolean)
      });
    }

    return jsonRes({ ok: false, error: 'Unknown action: ' + action }, 400);
  }

  return jsonRes({ ok: false, error: 'Method not allowed' }, 405);
};
