/**
 * Schenectady Patriots Wrestling — Persistent Cloud Vault & Backup API (/api/vault)
 * Enforces strict privacy: individual contact info is NEVER exposed in public GET responses;
 * business contact info is ONLY shown publicly when donorType === 'business' && showContactPublic === true;
 * Pass-It-Down Gear Exchange strips donor names and contact info from all public responses.
 */

import { fetchBothCnyTeams, fetchWithRetry, parseTeamPage, parseDualMeetBoxScore } from './_lib/cny-parser.mjs';
import { checkRateLimit } from './_lib/rate-limit.mjs';
import { coachPinIsConfigured, isValidCoachPin } from './_lib/coach-auth.mjs';
import { parseMatchCsv, mergeImportedMatches, matchRowKey } from './_lib/match-csv-import.mjs';
import { parseOffseasonCsv, mergeOffseasonEntries } from './_lib/offseason-csv-import.mjs';
import {
  getVaultStore,
  getVaultState,
  readJson,
  writeJson,
  normalizePledge,
  sanitizePledgeForPublic,
  projectCoachOnlyVaultCollections,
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

async function handleVaultRequest(req) {
  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers: CORS_HEADERS });
  }

  const store = await getVaultStore();
  if (!store) {
    return jsonRes({
      ok: false,
      storageMode: 'local-only',
      error: 'Netlify Blobs unavailable (local preview). Deploy via GitHub to Netlify to activate the cloud vault and scheduled backups.'
    }, 200);
  }

  const url = new URL(req.url);

  if (req.method === 'GET') {
    const downloadKey = url.searchParams.get('download');
    const fmt = url.searchParams.get('format');
    const privateExport = Boolean(downloadKey) || ['csv', 'alumni_csv', 'offseason_csv', 'gear_csv'].includes(fmt);
    const rate = await checkRateLimit(store, req, {
      scope: privateExport ? 'vault-private-export' : 'vault-public-read',
      limit: privateExport ? 6 : 120,
      windowMs: privateExport ? 60 * 60 * 1000 : 5 * 60 * 1000
    });
    if (!rate.ok) return jsonRes({ ok: false, error: 'Too many requests. Please try again later.' }, 429, { 'Retry-After': String(rate.retryAfterSeconds) });
    if (privateExport) {
      if (!coachPinIsConfigured()) return jsonRes({ ok: false, error: 'Private exports are disabled until a 12+ character COACH_PIN is configured in Netlify.' }, 503);
      if (!isValidCoachPin(req.headers.get('x-coach-pin'))) return jsonRes({ ok: false, error: 'Coach PIN required for this download.' }, 401);
    }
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
      const fname = `schenectady-wrestling-year-round-results-${new Date().toISOString().slice(0, 10)}.csv`;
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
    const publicGear = state.gearExchange.map(sanitizeGearForPublic).filter(Boolean);
    const coachAuthorized = coachPinIsConfigured() && isValidCoachPin(req.headers.get('x-coach-pin'));
    const coachOnly = projectCoachOnlyVaultCollections(state, coachAuthorized);

    // A coach-authenticated response contains private pending pledge data and backup
    // metadata, so it must never enter the shared CDN cache. Public visitors receive
    // an empty pending queue and no backup index at all.
    const isFresh = url.searchParams.get('fresh') === '1';
    const publicCache = (isFresh || coachAuthorized)
      ? { 'Cache-Control': 'no-store', 'Vary': 'X-Coach-Pin' }
      : {
          'Cache-Control': 'public, max-age=300, stale-while-revalidate=900',
          'Netlify-CDN-Cache-Control': 'public, durable, max-age=300, stale-while-revalidate=1800'
        };
    return jsonRes({
      ok: true,
      storageMode: 'netlify-blobs',
      coachAccess: coachAuthorized,
      pendingPledges: coachOnly.pendingPledges,
      approvedPledges: coachAuthorized ? coachOnly.approvedPledges : publicApproved,
      donorsUpdatedAt: state.donors.updatedAt,
      alumni: publicAlumni,
      matHours: state.matHours,
      gearExchange: publicGear,
      volunteerCount: Array.isArray(state.volunteers) ? state.volunteers.length : 0,
      offSeasonMatches: state.offSeasonMatches,
      cnySyncedAt: state.cnyLatest ? state.cnyLatest.syncedAt : null,
      cnyLatest: state.cnyLatest || null,
      backups: coachOnly.backups,
      lastBackupAt: state.backupIndex.length ? state.backupIndex[0].createdAt : null
    }, 200, publicCache);
  }

  if (req.method === 'POST') {
    const declaredLength = Number(req.headers.get('content-length') || 0);
    if (declaredLength > 2 * 1024 * 1024) return jsonRes({ ok: false, error: 'Submission is too large.' }, 413);
    let body = {};
    try {
      body = await req.json();
    } catch {
      return jsonRes({ ok: false, error: 'Invalid JSON body' }, 400);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonRes({ ok: false, error: 'A JSON object is required.' }, 400);
    }
    const actualBodyBytes = new TextEncoder().encode(JSON.stringify(body)).byteLength;
    if (actualBodyBytes > 2 * 1024 * 1024) {
      return jsonRes({ ok: false, error: 'Submission is too large.' }, 413);
    }

    const action = String(body.action || '');
    if (String(body.website || body._hp || body.companyWebsite || '').trim()) {
      return jsonRes({ ok: false, error: 'Submission could not be processed.' }, 400);
    }
    const rateRules = {
      add_pledge: [6, 60 * 60 * 1000],
      add_volunteer: [4, 60 * 60 * 1000],
      add_alumni: [4, 60 * 60 * 1000],
      add_gear_item: [5, 60 * 60 * 1000],
      log_mat_hours: [12, 60 * 60 * 1000],
      log_offseason_matches: [20, 60 * 60 * 1000],
      remove_offseason_match: [20, 60 * 60 * 1000],
      coach_auth: [6, 15 * 60 * 1000]
    };
    const rule = rateRules[action] || [30, 10 * 60 * 1000];
    const rate = await checkRateLimit(store, req, { scope: 'vault-post-' + action, limit: rule[0], windowMs: rule[1] });
    if (!rate.ok) return jsonRes({ ok: false, error: 'Too many submissions. Please try again later.' }, 429, { 'Retry-After': String(rate.retryAfterSeconds) });

    const COACH_ONLY_ACTIONS = new Set([
      'approve_pledge', 'decline_pledge', 'remove_approved', 'sync_donors',
      'remove_gear_item', 'import_cny_snapshot', 'import_cny_url', 'import_match_csv', 'import_offseason_csv', 'save_matside_dual', 'backup_now', 'restore_backup',
      'log_offseason_matches', 'remove_offseason_match'
    ]);
    if (action === 'coach_auth') {
      if (!coachPinIsConfigured()) return jsonRes({ ok: false, error: 'Coach access is disabled until a 12+ character COACH_PIN is configured in Netlify.' }, 503);
      if (!isValidCoachPin(req.headers.get('x-coach-pin'))) return jsonRes({ ok: false, error: 'That Coach PIN was not accepted.' }, 401);
      return jsonRes({ ok: true, action: 'coach_auth' }, 200, { 'Cache-Control': 'no-store', 'Vary': 'X-Coach-Pin' });
    }
    if (COACH_ONLY_ACTIONS.has(action)) {
      if (!coachPinIsConfigured()) return jsonRes({ ok: false, error: 'Coach actions are disabled until a 12+ character COACH_PIN is configured in Netlify.' }, 503);
      if (!isValidCoachPin(req.headers.get('x-coach-pin'))) return jsonRes({ ok: false, error: 'Coach PIN required for this action.' }, 401);
    }
    const state = await getVaultState(store);
    const nowIso = new Date().toISOString();

    if (action === 'add_volunteer') {
      const vol = body.volunteer || {};
      const name = String(vol.name || '').trim().slice(0, 120);
      const contact = String(vol.contact || '').trim().slice(0, 140);
      if (!name || !contact) return jsonRes({ ok: false, error: 'Name and contact required' }, 400);
      const entry = {
        id: String(vol.id || ('vol-' + Date.now())).slice(0, 64),
        name,
        contact,
        roles: Array.isArray(vol.roles) ? vol.roles.map((r) => String(r).slice(0, 80)).slice(0, 8) : ['General Volunteer Support'],
        notes: String(vol.notes || '').trim().slice(0, 300),
        createdAt: nowIso
      };
      const existingVolunteers = Array.isArray(state.volunteers) ? state.volunteers : [];
      const nextVolunteers = [entry, ...existingVolunteers.filter((v) => v && v.id !== entry.id)].slice(0, 200);
      await writeJson(store, 'volunteers/signups', nextVolunteers);
      return jsonRes({
        ok: true,
        action,
        volunteer: { id: entry.id, name: entry.name, roles: entry.roles, createdAt: entry.createdAt },
        totalVolunteers: nextVolunteers.length
      });
    }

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
      const nextAlumni = dedupeById([entry, ...state.alumni], normalizeAlumni).slice(0, 2000);
      await writeJson(store, 'alumni/directory', nextAlumni);
      const { contact, ...pubEntry } = entry;
      return jsonRes({ ok: true, action, alumni: pubEntry, totalAlumni: nextAlumni.length });
    }

    if (action === 'log_mat_hours') {
      const entry = normalizeMatHour(body.entry);
      if (!entry) return jsonRes({ ok: false, error: 'Wrestler name and valid hours required' }, 400);
      const nextEntries = dedupeById([entry, ...state.matHours], normalizeMatHour).slice(0, 4000);
      await writeJson(store, 'mat-hours/entries', nextEntries);
      return jsonRes({ ok: true, action, entry, totalEntries: nextEntries.length });
    }

    if (action === 'log_offseason_matches') {
      const entry = normalizeOffSeasonMatch(body.entry);
      if (!entry) return jsonRes({ ok: false, error: 'Enter a wrestler, valid year, and a W-L line where matches are 1–100 and wins do not exceed matches.' }, 400);
      // A deterministic entry ID lets a coach correct the same athlete/event/year
      // without creating a second copy of the same event in the overall totals.
      const nextEntries = dedupeById([entry, ...state.offSeasonMatches], normalizeOffSeasonMatch).slice(0, 2000);
      await writeJson(store, 'offseason/matches', nextEntries);
      return jsonRes({ ok: true, action, entry, totalEntries: nextEntries.length });
    }

    if (action === 'remove_offseason_match') {
      const id = String(body.id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
      if (!id) return jsonRes({ ok: false, error: 'A result entry ID is required.' }, 400);
      const nextEntries = state.offSeasonMatches.filter((entry) => entry.id !== id);
      if (nextEntries.length === state.offSeasonMatches.length) return jsonRes({ ok: false, error: 'Off-season result entry not found.' }, 404);
      await writeJson(store, 'offseason/matches', nextEntries);
      return jsonRes({ ok: true, action, totalEntries: nextEntries.length });
    }

    if (action === 'add_gear_item') {
      const item = normalizeGearItem(body.item);
      if (!item) return jsonRes({ ok: false, error: 'Gear size is required' }, 400);
      const nextGear = dedupeById([item, ...state.gearExchange], normalizeGearItem).slice(0, 500);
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

    if (action === 'import_match_csv') {
      const rawCsv = String(body.csv || '');
      if (!rawCsv.trim()) return jsonRes({ ok: false, error: 'Paste a CSV or tab-separated export first.' }, 400);
      if (rawCsv.length > 500000) return jsonRes({ ok: false, error: 'Import is too large. Split it into batches of 500 KB or less.' }, 413);

      const parsed = parseMatchCsv(rawCsv, { maxRows: 500 });
      if (!parsed.matches.length) {
        return jsonRes({ ok: false, error: parsed.rejected[0]?.reason || 'No valid match rows were found.', rejected: parsed.rejected.slice(0, 12) }, 400);
      }

      // Take a point-in-time backup before bulk mutation so a coach can roll back
      // an incorrectly mapped tournament export from the existing backup tools.
      const backup = await createFullBackupSnapshot(store, 'pre-match-csv-import', state.cnyLatest || null, {
        source: 'coach-authorized-csv-import',
        submittedRows: Math.max(0, rawCsv.split(/\r?\n/).length - 1)
      });
      if (!backup || !backup.ok) {
        return jsonRes({ ok: false, error: 'Could not create the pre-import backup. No match rows were changed.' }, 503);
      }

      const previous = state.cnyLatest || {};
      const existingBouts = Array.isArray(previous.bouts) ? previous.bouts : [];
      const existingKeys = new Set(existingBouts.map(matchRowKey));
      const incomingKeys = new Set();
      let addedCount = 0;
      for (const match of parsed.matches) {
        const key = matchRowKey(match);
        if (!existingKeys.has(key) && !incomingKeys.has(key)) addedCount += 1;
        incomingKeys.add(key);
      }
      const merged = mergeImportedMatches(existingBouts, parsed.matches);
      const nextCny = {
        boys: previous.boys || null,
        girls: previous.girls || null,
        bouts: merged.matches,
        syncedAt: nowIso,
        source: 'coach-authorized-csv-import'
      };
      await writeJson(store, 'cny/latest', nextCny);
      return jsonRes({
        ok: true,
        action,
        addedCount,
        duplicateCount: parsed.matches.length - addedCount,
        rejected: parsed.rejected.slice(0, 20),
        importedCount: parsed.matches.length,
        totalStoredBouts: merged.matches.length,
        backupKey: backup.backupKey,
        syncedAt: nowIso,
        boys: nextCny.boys,
        girls: nextCny.girls,
        bouts: nextCny.bouts
      });
    }

    if (action === 'import_offseason_csv') {
      const rawCsv = String(body.csv || '');
      if (!rawCsv.trim()) return jsonRes({ ok: false, error: 'Paste an event-summary CSV or tab-separated export first.' }, 400);
      if (rawCsv.length > 500000) return jsonRes({ ok: false, error: 'Import is too large. Split it into batches of 500 KB or less.' }, 413);

      const parsed = parseOffseasonCsv(rawCsv, { maxRows: 500 });
      if (!parsed.entries.length) {
        return jsonRes({ ok: false, error: parsed.rejected[0]?.reason || 'No valid event-summary rows were found.', rejected: parsed.rejected.slice(0, 12) }, 400);
      }

      const existing = Array.isArray(state.offSeasonMatches) ? state.offSeasonMatches : [];
      const existingById = new Map(existing.map((item) => [item.id, item]));
      const seenIncoming = new Set();
      const uniqueIncoming = [];
      let addedCount = 0;
      let updatedCount = 0;
      let duplicateCount = 0;
      const fields = ['wrestler', 'division', 'year', 'style', 'eventName', 'competitionPeriod', 'ageGroup', 'provider', 'matches', 'wins', 'losses', 'pinWins', 'techFallWins', 'majorDecisionWins', 'placement', 'weightClass', 'eventDate', 'eventUrl'];
      const comparable = (item) => JSON.stringify(fields.map((field) => item && item[field] != null ? item[field] : ''));

      for (const entry of parsed.entries) {
        if (seenIncoming.has(entry.id)) {
          duplicateCount += 1;
          continue;
        }
        seenIncoming.add(entry.id);
        uniqueIncoming.push(entry);
        const prior = existingById.get(entry.id);
        if (!prior) addedCount += 1;
        else if (comparable(prior) !== comparable(entry)) updatedCount += 1;
        else duplicateCount += 1;
      }

      let backupKey = '';
      let nextEntries = existing;
      if (addedCount || updatedCount) {
        const backup = await createFullBackupSnapshot(store, 'pre-offseason-csv-import', state.cnyLatest || null, {
          source: 'coach-authorized-year-round-csv-import',
          submittedRows: Math.max(0, rawCsv.split(/\r?\n/).length - 1)
        });
        if (!backup || !backup.ok) {
          return jsonRes({ ok: false, error: 'Could not create the pre-import backup. No event records were changed.' }, 503);
        }
        backupKey = backup.backupKey;
        const merged = mergeOffseasonEntries(existing, uniqueIncoming);
        nextEntries = dedupeById(merged.entries, normalizeOffSeasonMatch).slice(0, 2000);
        await writeJson(store, 'offseason/matches', nextEntries);
      }

      return jsonRes({
        ok: true,
        action,
        importedCount: uniqueIncoming.length,
        addedCount,
        updatedCount,
        duplicateCount,
        rejected: parsed.rejected.slice(0, 20),
        totalEntries: nextEntries.length,
        backupKey,
        offSeasonMatches: nextEntries
      });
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
      const eventDate = dateM ? dateM[1] : 'Date unavailable';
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
        const parsedDual = parseDualMeetBoxScore(rawHtml, division, body.boxScoreUrl || '');
        if (parsedDual && parsedDual.bouts.length) {
          const prev = state.cnyLatest || {};
          const prevBouts = Array.isArray(prev.bouts) ? prev.bouts : [];
          const nextBouts = [...parsedDual.bouts, ...prevBouts.filter((b) => !(b && b.date === parsedDual.date && b.school === parsedDual.opponent && b.division === parsedDual.bouts[0].division))].slice(0, 400);
          const nextCny = {
            boys: prev.boys || null,
            girls: prev.girls || null,
            bouts: nextBouts,
            syncedAt: nowIso,
            source: 'coach-boxscore-import'
          };
          await writeJson(store, 'cny/latest', nextCny);
          return jsonRes({
            ok: true,
            action,
            mode: 'boxscore',
            division,
            syncedAt: nowIso,
            boutCount: parsedDual.bouts.length,
            opponent: parsedDual.opponent,
            date: parsedDual.date,
            bouts: nextBouts,
            boys: nextCny.boys,
            girls: nextCny.girls
          });
        }
        return jsonRes({ ok: false, error: 'Could not detect CNY roster, schedule, or dual meet box score. Open your CNY team page (#0258 / #0931) or dual meet box score, Select All -> Copy (or View Source), and paste it here.' }, 400);
      }
      const prev = state.cnyLatest || {};
      const nextCny = {
        boys: division === 'boys' ? parsed : (prev.boys || null),
        girls: division === 'girls' ? parsed : (prev.girls || null),
        bouts: Array.isArray(prev.bouts) ? prev.bouts : [],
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


    if (action === 'save_matside_dual') {
      const division = body.division === 'girls' ? 'girls' : 'boys';
      const opponent = String(body.opponent || '').trim().slice(0, 100);
      const dateStr = String(body.date || '').trim().slice(0, 30);
      const teamScore = String(body.teamScore ?? '').trim().slice(0, 8);
      const oppScore = String(body.oppScore ?? '').trim().slice(0, 8);
      const rawBouts = Array.isArray(body.bouts) ? body.bouts : [];
      if (!opponent) return jsonRes({ ok: false, error: 'Opponent name is required.' }, 400);

      const p0 = parseInt(teamScore, 10);
      const p1 = parseInt(oppScore, 10);
      const wl = (!Number.isNaN(p0) && !Number.isNaN(p1)) ? (p0 >= p1 ? 'W' : 'L') : 'W';
      const resultStr = (!Number.isNaN(p0) && !Number.isNaN(p1)) ? `${wl} ${p0}–${p1}` : 'Final';
      const eventId = `${division}-${opponent.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 14)}-${dateStr.replace(/[^0-9]/g, '').slice(0, 4) || Date.now()}`;
      const boxScoreUrl = division === 'girls'
        ? 'https://www.cnywrestling.com/ii/teams/?id=0931'
        : 'https://www.cnywrestling.com/ii/teams/?id=0258';

      const cleanBouts = rawBouts.slice(0, 20).map((b) => ({
        eventId,
        division: division === 'girls' ? 'girls' : 'varsity',
        wrestler: String(b.wrestler || '').trim().slice(0, 80),
        date: dateStr,
        weight: String(b.weight || '').trim().slice(0, 8),
        result: b.result === 'L' ? 'L' : 'W',
        opponent: String(b.opponent || 'Opponent').trim().slice(0, 80),
        school: opponent,
        method: String(b.method || 'DEC').toUpperCase().slice(0, 8),
        score: String(b.score || '').trim().slice(0, 30),
        event: `Dual Meet vs. ${opponent} (${resultStr})`,
        boxScoreUrl
      })).filter((b) => b.wrestler && b.weight);

      const scheduleEntry = {
        eventId,
        date: dateStr || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        matchKey: dateStr,
        opponent,
        venue: String(body.venue || 'Matside Quick Entry').trim().slice(0, 80),
        type: body.isHome ? 'home' : 'away',
        tag: body.isHome ? 'Home Dual' : 'Dual',
        status: 'completed',
        result: resultStr,
        teamScore: String(teamScore || ''),
        oppScore: String(oppScore || ''),
        boxScoreUrl
      };

      const prev = state.cnyLatest || {};
      const prevDiv = (division === 'girls' ? prev.girls : prev.boys) || { division, roster: [], schedule: [] };
      const prevSched = Array.isArray(prevDiv.schedule) ? prevDiv.schedule : [];
      const nextSched = [scheduleEntry, ...prevSched.filter((e) => !(e && e.opponent && e.opponent.toLowerCase() === opponent.toLowerCase() && e.date === scheduleEntry.date))];
      const updatedDiv = {
        ...prevDiv,
        division,
        latestCompleted: scheduleEntry,
        schedule: nextSched
      };
      const prevBouts = Array.isArray(prev.bouts) ? prev.bouts : [];
      const nextBouts = [...cleanBouts, ...prevBouts.filter((b) => !(b && b.eventId === eventId))].slice(0, 500);
      const nextCny = {
        boys: division === 'boys' ? updatedDiv : (prev.boys || null),
        girls: division === 'girls' ? updatedDiv : (prev.girls || null),
        bouts: nextBouts,
        syncedAt: nowIso,
        source: 'coach-matside-entry'
      };
      await writeJson(store, 'cny/latest', nextCny);
      return jsonRes({
        ok: true,
        action,
        division,
        syncedAt: nowIso,
        scheduleEntry,
        boutCount: cleanBouts.length,
        boys: nextCny.boys,
        girls: nextCny.girls,
        bouts: nextBouts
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
      if (Array.isArray(snap.volunteers)) await writeJson(store, 'volunteers/signups', snap.volunteers);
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
}

export default async (req) => {
  try {
    return await handleVaultRequest(req);
  } catch (error) {
    console.error('Vault request failed:', error);
    return jsonRes({ ok: false, error: 'The secure cloud vault is temporarily unavailable. No change was confirmed.' }, 503);
  }
};
