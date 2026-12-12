/**
 * Schenectady Patriots Wrestling — Persistent Cloud Vault & Backup API (/api/vault)
 * Enforces strict privacy: individual contact info is NEVER exposed in public GET responses;
 * business contact info is ONLY shown publicly when donorType === 'business' && showContactPublic === true;
 * Pass-It-Down Gear Exchange strips donor names and contact info from all public responses.
 */

import { fetchBothCnyTeams, fetchWithRetry, parseTeamPage } from './_lib/cny-parser.mjs';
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
  normalizeOffSeasonMatch,
  dedupeById,
  createFullBackupSnapshot,
  buildDonorsCsv,
  buildAlumniCsv,
  buildGearCsv,
  buildOffSeasonCsv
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

    if (fmt === 'offseason_csv') {
      const csv = buildOffSeasonCsv(state.offSeasonMatches);
      const fname = `schenectady-wrestling-offseason-matches-${new Date().toISOString().slice(0, 10)}.csv`;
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
          'Cache-Control': 'public, max-age=300, stale-while-revalidate=900',
          'Netlify-CDN-Cache-Control': 'public, durable, max-age=300, stale-while-revalidate=1800'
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
      offSeasonMatches: state.offSeasonMatches,
      cnySyncedAt: state.cnyLatest ? state.cnyLatest.syncedAt : null,
      cnyLatest: state.cnyLatest || null,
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
    const COACH_ONLY_ACTIONS = new Set([
      'approve_pledge', 'decline_pledge', 'remove_approved', 'sync_donors',
      'remove_gear_item', 'import_cny_snapshot', 'import_cny_url', 'backup_now', 'restore_backup'
    ]);
    const configuredPin = String(process.env.COACH_PIN || '').trim();
    if (configuredPin && COACH_ONLY_ACTIONS.has(action)) {
      const providedPin = String(req.headers.get('x-coach-pin') || '').trim();
      if (providedPin !== configuredPin) {
        return jsonRes({ ok: false, error: 'Coach PIN required for this action.' }, 401);
      }
    }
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

    if (action === 'log_offseason_matches') {
      const entry = normalizeOffSeasonMatch(body.entry);
      if (!entry) return jsonRes({ ok: false, error: 'Wrestler name and valid match count required' }, 400);
      const nextEntries = dedupeById([entry, ...state.offSeasonMatches], normalizeOffSeasonMatch);
      await writeJson(store, 'offseason/matches', nextEntries);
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

    if (action === 'import_cny_url') {
      const division = body.division === 'girls' ? 'girls' : 'boys';
      const rawUrl = String(body.url || '').trim();
      let parsedUrl;
      try {
        parsedUrl = new URL(rawUrl);
      } catch {
        return jsonRes({ ok: false, error: 'Please paste a valid https://www.cnywrestling.com/... link.' }, 400);
      }
      if (!/(^|\.)cnywrestling\.com$/i.test(parsedUrl.hostname) || parsedUrl.protocol !== 'https:') {
        return jsonRes({ ok: false, error: 'Only official https://www.cnywrestling.com/ links are allowed.' }, 400);
      }

      const fetched = await fetchWithRetry(parsedUrl.toString());
      if (!fetched.ok || !fetched.html) {
        const is511 = fetched.status === 511 || fetched.status === 403;
        return jsonRes({
          ok: false,
          cnyBlocked: is511,
          error: is511
            ? `CNY Wrestling blocked the cloud server IP (HTTP ${fetched.status}). Open the link in your browser, press Ctrl+U → Ctrl+A → Ctrl+C, and paste into the HTML backup box below.`
            : `Could not reach CNY Wrestling (${fetched.error || 'timeout'}). Try the HTML paste backup below.`
        }, 200);
      }

      // 1) Try full team page parser first (works for team roster/schedule URLs)
      const parsedTeam = parseTeamPage(fetched.html, division);
      if (parsedTeam && (parsedTeam.roster.length > 0 || parsedTeam.schedule.length > 0)) {
        const prev = state.cnyLatest || {};
        const nextCny = {
          boys: division === 'boys' ? parsedTeam : (prev.boys || null),
          girls: division === 'girls' ? parsedTeam : (prev.girls || null),
          syncedAt: nowIso,
          source: 'coach-url-import'
        };
        await writeJson(store, 'cny/latest', nextCny);
        return jsonRes({
          ok: true,
          action,
          mode: 'team',
          division,
          syncedAt: nowIso,
          rosterCount: parsedTeam.roster.length,
          scheduleCount: parsedTeam.schedule.length,
          boys: nextCny.boys,
          girls: nextCny.girls
        });
      }

      // 2) Otherwise parse as an individual match or tournament results page and save link/summary
      const titleM = fetched.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || fetched.html.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/i);
      const eventTitle = titleM
        ? titleM[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140)
        : 'CNY Wrestling Match / Tournament Results';
      const dateM = fetched.html.match(/\b(\d{1,2}\/\d{1,2}\/\d{2,4})\b/);
      const eventDate = dateM ? dateM[1] : new Date().toLocaleDateString('en-US');
      const existingEvents = (await readJson(store, 'cny/custom-events', [])) || [];
      const newEvt = {
        id: 'cny_evt_' + Date.now(),
        division,
        title: eventTitle,
        date: eventDate,
        url: parsedUrl.toString(),
        importedAt: nowIso
      };
      const nextEvents = [newEvt, ...existingEvents.filter((e) => e && e.url !== newEvt.url)].slice(0, 40);
      await writeJson(store, 'cny/custom-events', nextEvents);
      return jsonRes({
        ok: true,
        action,
        mode: 'event',
        division,
        syncedAt: nowIso,
        event: newEvt,
        totalCustomEvents: nextEvents.length
      });
    }

    if (action === 'import_cny_snapshot') {
      const division = body.division === 'girls' ? 'girls' : 'boys';
      const rawHtml = String(body.html || '');
      if (rawHtml.length < 30) {
        return jsonRes({ ok: false, error: 'Please paste the copied CNY Wrestling page text (Select All -> Copy) or page HTML.' }, 400);
      }
      const parsed = parseTeamPage(rawHtml, division);
      if (!parsed || (!parsed.roster.length && !parsed.schedule.length)) {
        return jsonRes({ ok: false, error: 'Could not detect CNY roster or match schedule. Open your CNY team page (#0258 or #0931), Select All -> Copy (or View Source), and paste it here.' }, 400);
      }
      const prev = state.cnyLatest || {};
      const nextCny = {
        boys: division === 'boys' ? parsed : (prev.boys || null),
        girls: division === 'girls' ? parsed : (prev.girls || null),
        syncedAt: nowIso,
        source: 'coach-paste-import'
      };
      await writeJson(store, 'cny/latest', nextCny);
      return jsonRes({
        ok: true,
        action,
        division,
        syncedAt: nowIso,
        rosterCount: parsed.roster.length,
        scheduleCount: parsed.schedule.length,
        boys: nextCny.boys,
        girls: nextCny.girls
      });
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
      if (Array.isArray(snap.offSeasonMatches)) await writeJson(store, 'offseason/matches', dedupeById(snap.offSeasonMatches, normalizeOffSeasonMatch));
      if (snap.cnySnapshot) await writeJson(store, 'cny/latest', snap.cnySnapshot);

      return jsonRes({
        ok: true,
        action,
        restoredFrom: targetKey,
        pendingPledges: restoredDonors.pending.map(sanitizePledgeForPublic),
        approvedPledges: restoredDonors.approved.map(sanitizePledgeForPublic),
        alumni: (snap.alumni || []).map(({ contact, ...pub }) => pub),
        matHours: snap.matHours || [],
        gearExchange: (snap.gearExchange || []).map(sanitizeGearForPublic).filter(Boolean),
        offSeasonMatches: snap.offSeasonMatches || []
      });
    }

    return jsonRes({ ok: false, error: 'Unknown action: ' + action }, 400);
  }

  return jsonRes({ ok: false, error: 'Method not allowed' }, 405);
};
