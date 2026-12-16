/**
 * Public CNY refresh endpoint.
 * Pulls the two public Schenectady team pages and a small, bounded set of
 * directly-linked public dual-meet box scores. It never logs in, probes hidden
 * endpoints, or retries through alternate identities when a provider blocks it.
 */
import { getStore } from '@netlify/blobs';
import { checkRateLimit } from './_lib/rate-limit.mjs';
import {
  BOYS_URL,
  GIRLS_URL,
  fetchBothCnyTeams,
  fetchHtmlOnce,
  parseDualMeetBoxScore
} from './_lib/cny-parser.mjs';

const CACHE_KEY = 'cny/public-feed-latest';
const CACHE_MAX_AGE_MS = 2 * 60 * 60 * 1000;
const BOX_SCORE_TIMEOUT_MS = 2400;
const MAX_BOX_SCORES_PER_TEAM = 3;
const MAX_RETAINED_BOUTS = 1600;

async function readCache() {
  try {
    const store = getStore('schenectady-vault');
    const publicCache = await store.get(CACHE_KEY, { type: 'json' });
    if (publicCache?.ok) return publicCache;
    // Older builds and the weekly backup path used cny/latest. Retain a
    // compatibility fallback while all successful refreshes now update both.
    return await store.get('cny/latest', { type: 'json' });
  } catch {
    return null;
  }
}

async function writeCache(payload) {
  let publicFeedStored = false;
  let vaultSnapshotStored = false;
  const errors = [];
  try {
    const store = getStore('schenectady-vault');
    const writes = await Promise.allSettled([
      store.setJSON(CACHE_KEY, payload),
      // The shared vault and weekly backup reader use this canonical key.
      // Persisting here keeps coach diagnostics/backups aligned with the
      // scheduled public feed, including the retained individual bout rows.
      store.setJSON('cny/latest', payload)
    ]);
    publicFeedStored = writes[0].status === 'fulfilled';
    vaultSnapshotStored = writes[1].status === 'fulfilled';
    writes.forEach((result) => {
      if (result.status === 'rejected') errors.push(String(result.reason?.message || result.reason || 'Storage write failed'));
    });
  } catch (error) {
    errors.push(String(error?.message || error));
  }
  return { publicFeedStored, vaultSnapshotStored, errors };
}

function getRecentDualScoreUrls(team) {
  const schedule = Array.isArray(team?.schedule) ? team.schedule : [];
  const candidates = schedule.filter((entry) =>
    entry && entry.status === 'completed' &&
    /\/dualmeet\.php\?/i.test(String(entry.boxScoreUrl || ''))
  );
  const unique = [];
  const seen = new Set();
  for (const entry of candidates.slice().reverse()) {
    const url = String(entry.boxScoreUrl || '').trim();
    if (!url || seen.has(url)) continue;
    seen.add(url);
    unique.push(url);
    if (unique.length >= MAX_BOX_SCORES_PER_TEAM) break;
  }
  return unique;
}

function boutKey(bout) {
  return [
    bout.division || '', bout.date || '', bout.weight || '',
    String(bout.wrestler || '').toLowerCase().replace(/\s+/g, ' ').trim(),
    String(bout.opponent || '').toLowerCase().replace(/\s+/g, ' ').trim()
  ].join('|');
}

function mergeBouts(incoming, previous) {
  const merged = [];
  const seen = new Set();
  for (const bout of [...(incoming || []), ...(previous || [])]) {
    if (!bout || !bout.wrestler || !bout.opponent || !bout.result) continue;
    const key = boutKey(bout);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(bout);
  }
  return merged.slice(0, MAX_RETAINED_BOUTS);
}

async function collectDualMeetBouts(team, division) {
  const urls = getRecentDualScoreUrls(team);
  const results = await Promise.allSettled(urls.map(async (url) => {
    const fetched = await fetchHtmlOnce(url, BOX_SCORE_TIMEOUT_MS);
    if (!fetched.ok || !fetched.html) {
      return { url, ok: false, status: fetched.status || 0, error: fetched.error || 'Unavailable' };
    }
    const parsed = parseDualMeetBoxScore(fetched.html, division, url);
    return {
      url,
      ok: Boolean(parsed?.bouts?.length),
      boutCount: parsed?.bouts?.length || 0,
      bouts: parsed?.bouts || []
    };
  }));

  const bouts = [];
  const checks = [];
  for (const result of results) {
    if (result.status === 'fulfilled') {
      checks.push({ url: result.value.url, ok: result.value.ok, boutCount: result.value.boutCount || 0, status: result.value.status || 200, error: result.value.error || '' });
      bouts.push(...(result.value.bouts || []));
    } else {
      checks.push({ ok: false, error: String(result.reason?.message || result.reason || 'Fetch failed') });
    }
  }
  return { bouts, checks };
}

function jsonResponse(payload, status, force) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Cache-Control': force ? 'no-store' : 'public, max-age=180, stale-while-revalidate=600',
      'Netlify-CDN-Cache-Control': force ? 'no-store' : 'public, durable, max-age=300, stale-while-revalidate=900'
    }
  });
}

export default async (req) => {
  const force = new URL(req.url).searchParams.get('force') === '1';
  if (req.method === 'OPTIONS') return new Response('', { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Cache-Control': 'no-store' } });
  if (req.method !== 'GET') return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405, true);

  const previous = await readCache();
  const previousAge = previous?.syncedAt ? Date.now() - Date.parse(previous.syncedAt) : Infinity;
  if (!force && previous?.ok && previousAge >= 0 && previousAge < CACHE_MAX_AGE_MS) {
    return jsonResponse({ ...previous, cacheHit: true }, 200, false);
  }

  // Best-effort abuse barrier for forced or expired-cache upstream refreshes.
  try {
    const rate = await checkRateLimit(getStore('schenectady-vault'), req, {
      scope: 'cny-public-feed-refresh', limit: 12, windowMs: 15 * 60 * 1000
    });
    if (!rate.ok) {
      if (previous?.ok) return jsonResponse({ ...previous, degraded: true, source: 'cny-rate-limit-cache', warning: 'Refresh limit reached; showing the last saved public snapshot.' }, 200, true);
      return jsonResponse({ ok: false, degraded: true, error: 'Refresh limit reached. Please retry later.' }, 429, true);
    }
  } catch (_) {
    // Continue if Netlify Blobs rate-limit storage is unavailable.
  }

  try {
    const fetched = await fetchBothCnyTeams();
    const boysLive = Boolean(fetched.boys && ((fetched.boys.roster || []).length || (fetched.boys.schedule || []).length));
    const girlsLive = Boolean(fetched.girls && ((fetched.girls.roster || []).length || (fetched.girls.schedule || []).length));
    const boys = boysLive ? fetched.boys : (previous?.boys || null);
    const girls = girlsLive ? fetched.girls : (previous?.girls || null);
    const liveTeamCount = Number(boysLive) + Number(girlsLive);

    if (!liveTeamCount) {
      const checkedAt = new Date().toISOString();
      const errors = [fetched.boysFetch?.error, fetched.girlsFetch?.error].filter(Boolean).join('; ') || 'Both public team pages were unavailable.';
      if (previous?.ok) {
        return jsonResponse({ ...previous, degraded: true, source: 'cny-cache-fallback', warning: errors, checkedAt }, 200, true);
      }
      return jsonResponse({
        ok: false,
        degraded: true,
        source: 'cny-upstream-unavailable',
        syncedAt: null,
        checkedAt,
        warning: errors,
        sources: {
          boys: { ok: false, status: fetched.boysFetch?.status || 0, error: fetched.boysFetch?.error || 'Unavailable', url: BOYS_URL },
          girls: { ok: false, status: fetched.girlsFetch?.status || 0, error: fetched.girlsFetch?.error || 'Unavailable', url: GIRLS_URL }
        }
      }, 503, true);
    }

    const [boysBouts, girlsBouts] = await Promise.all([
      boysLive ? collectDualMeetBouts(fetched.boys, 'boys') : Promise.resolve({ bouts: [], checks: [] }),
      girlsLive ? collectDualMeetBouts(fetched.girls, 'girls') : Promise.resolve({ bouts: [], checks: [] })
    ]);

    const bouts = mergeBouts(
      [...boysBouts.bouts, ...girlsBouts.bouts],
      Array.isArray(previous?.bouts) ? previous.bouts : []
    );
    const boxScoreChecks = [...boysBouts.checks, ...girlsBouts.checks];
    const failedBoxScores = boxScoreChecks.filter((check) => !check.ok);
    const dualResultsPartial = failedBoxScores.length > 0;
    const warningParts = [];
    if (liveTeamCount < 2) warningParts.push('One public team page was unavailable; retained the last known data for that division.');
    if (dualResultsPartial) warningParts.push(`${failedBoxScores.length} of ${boxScoreChecks.length} linked dual box scores could not be parsed; showing retained results where available.`);
    const syncedAt = new Date().toISOString();
    const payload = {
      ok: true,
      source: 'cny-public-pages',
      degraded: liveTeamCount < 2 || dualResultsPartial,
      warning: warningParts.join(' '),
      syncedAt,
      scheduleCoverage: {
        boysRoster: boys?.roster?.length || 0,
        girlsRoster: girls?.roster?.length || 0,
        boysEvents: boys?.schedule?.length || 0,
        girlsEvents: girls?.schedule?.length || 0,
        fetchedDualBoxScores: boxScoreChecks.length,
        parsedDualBoxScores: boxScoreChecks.filter((check) => check.ok).length,
        failedDualBoxScores: failedBoxScores.length,
        retainedBoutRows: bouts.length
      },
      sources: {
        boys: { ok: boysLive, status: fetched.boysFetch?.status || 0, error: fetched.boysFetch?.error || '', url: BOYS_URL },
        girls: { ok: girlsLive, status: fetched.girlsFetch?.status || 0, error: fetched.girlsFetch?.error || '', url: GIRLS_URL },
        dualMeetBoxScores: boxScoreChecks
      },
      boys,
      girls,
      bouts
    };
    const persistence = await writeCache(payload);
    payload.persistence = {
      publicFeedStored: persistence.publicFeedStored,
      vaultSnapshotStored: persistence.vaultSnapshotStored
    };
    if (!persistence.publicFeedStored || !persistence.vaultSnapshotStored) {
      payload.storageWarning = 'Fresh public data was parsed, but one or more shared snapshots could not be saved. ' + persistence.errors.join('; ');
    }
    return jsonResponse(payload, 200, force);
  } catch (error) {
    if (previous?.ok) {
      return jsonResponse({
        ...previous,
        degraded: true,
        source: 'cny-cache-fallback',
        warning: String(error?.message || error),
        checkedAt: new Date().toISOString()
      }, 200, true);
    }
    return jsonResponse({ ok: false, error: String(error?.message || error) }, 500, true);
  }
};
