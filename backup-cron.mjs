/**
 * Schenectady Patriots Wrestling — Weekly Cloud Backup (Netlify Scheduled Function).
 * CNY roster/schedule/dual-bout refresh is owned by /api/cny-feed and its
 * four-hour GitHub Actions workflow. This job deliberately does not scrape or
 * overwrite cny/latest, so it cannot replace a richer public snapshot with a
 * roster-only payload that drops retained individual bouts.
 */

import { getVaultStore, readJson, createFullBackupSnapshot } from './_lib/vault-store.mjs';

export const config = {
  schedule: '0 11 * * 1' // Mondays at 11:00 UTC (06:00 EST / 07:00 EDT)
};

function isVarsitySeason(date) {
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  if (m === 11 && d >= 15) return true;
  if (m === 12 || m === 1 || m === 2) return true;
  return m === 3 && d <= 10;
}

export default async () => {
  try {
    const store = await getVaultStore();
    if (!store) {
      console.error('[backup-cron] Netlify Blobs store unavailable; scheduled backup was not completed.');
      return new Response(JSON.stringify({ ok: false, reason: 'store-unavailable' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
    }

    const now = new Date();
    const inSeason = isVarsitySeason(now);
    // Always snapshot the canonical latest CNY payload exactly as stored.
    // Do not fetch a thinner roster-only response here and overwrite bout data.
    const latestCny = await readJson(store, 'cny/latest', null);
    const result = await createFullBackupSnapshot(
      store,
      inSeason ? 'weekly-varsity-backup' : 'weekly-offseason-backup',
      latestCny,
      {
        cadence: 'weekly-monday-6am-et',
        cron: '0 11 * * 1',
        varsitySeasonActive: inSeason,
        cnyRefreshOwnedBy: 'github-actions-every-4-hours'
      }
    );

    if (!result || result.ok !== true) {
      throw new Error('Scheduled backup did not confirm a completed snapshot.');
    }

    console.log('[backup-cron] Completed weekly cloud backup:', JSON.stringify(result));
    return new Response(JSON.stringify({ ...result, cnyLastSyncedAt: latestCny?.syncedAt || null }), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  } catch (err) {
    console.error('[backup-cron] Scheduled backup failed:', err);
    return new Response(JSON.stringify({ ok: false, reason: 'backup-failed' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }
};
