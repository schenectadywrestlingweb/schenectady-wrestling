/** Trigger a forced refresh of public CNY team data from the deployed site. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCnyStaticSnapshot } from '../netlify/functions/_lib/cny-static-snapshot.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CNY_STATIC_FILE = path.join(ROOT, 'data', 'cny-latest.json');
const base = String(process.env.SITE_URL || 'https://schenectadywrestling.com').trim();
let endpoint;
try {
  const parsed = new URL(base);
  if (parsed.protocol !== 'https:') throw new Error('SITE_URL must use HTTPS.');
  endpoint = new URL('/api/cny-feed?force=1', parsed.origin);
} catch (error) {
  console.error('Invalid SITE_URL:', error.message);
  process.exit(1);
}

const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 20000);
try {
  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { 'Accept': 'application/json', 'User-Agent': 'SchenectadyPatriotsWrestlingSync/1.0' },
    cache: 'no-store',
    signal: controller.signal
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.ok) {
    throw new Error(data?.warning || data?.error || `Endpoint returned HTTP ${response.status}`);
  }
  const coverage = data.scheduleCoverage || {};
  const staticSnapshot = createCnyStaticSnapshot(data);
  if (staticSnapshot) {
    // Don't let an older scheduled/cached response replace a newer checked-in snapshot.
    let existing = null;
    try { existing = JSON.parse(await fs.readFile(CNY_STATIC_FILE, 'utf8')); } catch (_) {}
    const existingTs = Date.parse(existing?.syncedAt || '');
    const incomingTs = Date.parse(staticSnapshot.syncedAt);
    if (!Number.isFinite(existingTs) || incomingTs >= existingTs) {
      const tempFile = CNY_STATIC_FILE + '.tmp';
      await fs.mkdir(path.dirname(CNY_STATIC_FILE), { recursive: true });
      await fs.writeFile(tempFile, JSON.stringify(staticSnapshot, null, 2) + '\n', 'utf8');
      await fs.rename(tempFile, CNY_STATIC_FILE);
      console.log(`Updated static CNY roster snapshot: boys ${staticSnapshot.boys.roster.length}, girls ${staticSnapshot.girls.roster.length}.`);
    } else {
      console.log('Kept the newer checked-in CNY roster snapshot; incoming data was older.');
    }
  } else {
    console.warn('Static CNY roster snapshot was not updated: both public team pages must be complete and current.');
  }
  console.log(`CNY public refresh: ${data.degraded ? 'PARTIAL' : 'OK'}`);
  console.log(`Boys roster/events: ${coverage.boysRoster || 0}/${coverage.boysEvents || 0}`);
  console.log(`Girls roster/events: ${coverage.girlsRoster || 0}/${coverage.girlsEvents || 0}`);
  console.log(`Public dual box-score pages checked: ${coverage.fetchedDualBoxScores || 0}`);
  console.log(`Retained match rows: ${coverage.retainedBoutRows || 0}`);
  console.log(`Synced: ${data.syncedAt || 'not updated'}; source: ${data.source || 'unknown'}`);
  if (data.degraded) {
    console.warn(data.warning || 'At least one public source is unavailable; cached data was retained.');
    // Team rosters may still have refreshed successfully even when one linked
    // dual score is partial. Preserve that snapshot, but flag the workflow run.
    process.exitCode = 1;
  }
} catch (error) {
  console.error('CNY public refresh failed:', error.message || error);
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
}
