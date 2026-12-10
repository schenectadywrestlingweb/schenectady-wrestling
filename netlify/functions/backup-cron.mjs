/**
 * Schenectady Patriots Wrestling — Automatic 12-Hour Scheduled Backup (Netlify Scheduled Function)
 * Runs automatically every 12 hours (00:00 & 12:00 UTC / ~7 AM & 7 PM ET):
 * 1. Pulls fresh live Boys (#0258) & Girls (#0931) stats, rosters, and schedules from CNY Wrestling
 * 2. Refreshes the persistent cloud CNY cache ("cny/latest") so the site stays fast & resilient
 * 3. Saves an immutable timestamped backup of ALL stats + ALL donors/pledges into Netlify Blobs
 *    (maintains 60 rolling 12-hour restore points = 30 full days of disaster recovery).
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson, createFullBackupSnapshot } from './_lib/vault-store.mjs';

export const config = {
  schedule: '0 */12 * * *'
};

export default async () => {
  const store = getVaultStore();
  if (!store) {
    console.warn('[backup-cron] Netlify Blobs store unavailable; skipping scheduled backup.');
    return new Response(JSON.stringify({ ok: false, reason: 'store-unavailable' }), { status: 200 });
  }

  const nowIso = new Date().toISOString();
  const prevCny = await readJson(store, 'cny/latest', null);

  let freshCny = prevCny;
  try {
    const { boys, girls } = await fetchBothCnyTeams();
    if (boys || girls) {
      freshCny = {
        boys: boys || (prevCny && prevCny.boys) || null,
        girls: girls || (prevCny && prevCny.girls) || null,
        syncedAt: nowIso,
        source: 'scheduled-12h-cron'
      };
      await writeJson(store, 'cny/latest', freshCny);
    }
  } catch (err) {
    console.warn('[backup-cron] CNY fetch warning (using last cached stats):', err);
  }

  const result = await createFullBackupSnapshot(store, 'scheduled-12h', freshCny, {
    cadence: 'every-12-hours',
    cron: '0 */12 * * *'
  });

  console.log('[backup-cron] Completed 12-hour backup:', JSON.stringify(result));
  return new Response(JSON.stringify(result), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
};
