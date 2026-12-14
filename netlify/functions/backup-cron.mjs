/**
 * Schenectady Patriots Wrestling — Weekly Scheduled Auto-Sync & Cloud Backup (Netlify Scheduled Function)
 * Runs ONCE A WEEK every Monday at 11:00 UTC (06:00 EST / 07:00 EDT).
 * - During Varsity Season (Nov 15 – Mar 10): pulls fresh Boys (#0258) & Girls (#0931) stats from CNY Wrestling
 *   and saves to Netlify Blobs ("cny/latest") for the whole week.
 * - During Off-Season (Mar 11 – Nov 14): skips CNY Wrestling scraping completely to save credits and
 *   runs the weekly cloud backup snapshot (Donors, Alumni, 100-Mat-Hours, Off-Season Matches Club, Gear Exchange).
 */

import { fetchBothCnyTeams } from './_lib/cny-parser.mjs';
import { getVaultStore, readJson, writeJson, createFullBackupSnapshot } from './_lib/vault-store.mjs';

export const config = {
  schedule: '0 11 * * 1' // Weekly: Mondays at 11:00 UTC (06:00 EST / 07:00 EDT)
};

function isVarsitySeason(date) {
  const m = date.getUTCMonth() + 1; // 1–12
  const d = date.getUTCDate();
  // Varsity wrestling season: Nov 15 through Mar 10
  if (m === 11 && d >= 15) return true;
  if (m === 12 || m === 1 || m === 2) return true;
  if (m === 3 && d <= 10) return true;
  return false;
}

export default async () => {
  try {
    const store = getVaultStore();
    if (!store) {
      console.error('[backup-cron] Netlify Blobs store unavailable; scheduled backup was not completed.');
      return new Response(JSON.stringify({ ok: false, reason: 'store-unavailable' }), {
        status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
    }

    const now = new Date();
    const nowIso = now.toISOString();
    const inSeason = isVarsitySeason(now);
    const prevCny = await readJson(store, 'cny/latest', null);

    let freshCny = prevCny;
    if (inSeason) {
      try {
        const { boys, girls } = await fetchBothCnyTeams();
        if (boys || girls) {
          freshCny = {
            boys: boys || (prevCny && prevCny.boys) || null,
            girls: girls || (prevCny && prevCny.girls) || null,
            syncedAt: nowIso,
            source: 'scheduled-weekly-varsity'
          };
          await writeJson(store, 'cny/latest', freshCny);
        }
      } catch (err) {
        console.warn('[backup-cron] CNY weekly fetch warning (using last cached stats):', err);
      }
    } else {
      console.log('[backup-cron] Off-season window (Mar 11 – Nov 14): skipping CNY Wrestling scrape.');
    }

    const result = await createFullBackupSnapshot(store, inSeason ? 'weekly-varsity' : 'weekly-offseason', freshCny, {
      cadence: 'weekly-monday-6am-et',
      cron: '0 11 * * 1',
      varsitySeasonActive: inSeason
    });

    if (!result || result.ok !== true) {
      throw new Error('Scheduled backup did not confirm a completed snapshot.');
    }

    console.log('[backup-cron] Completed weekly sync & backup:', JSON.stringify(result));
    return new Response(JSON.stringify(result), {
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
