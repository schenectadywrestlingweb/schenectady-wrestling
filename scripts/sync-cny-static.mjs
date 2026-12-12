/**
 * Schenectady Patriots Wrestling — GitHub Actions Static CNY Sync (0 Netlify Credits)
 * Runs on GitHub's Azure runner using headless Chromium (Playwright) to fetch
 * CNY Wrestling Boys (#0258) & Girls (#0931), parses them with our shared
 * cny-parser.mjs, and writes data/cny-latest.json for Netlify's free static CDN.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOYS_URL, GIRLS_URL, parseTeamPage, parseDualMeetBoxScore } from '../netlify/functions/_lib/cny-parser.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../data/cny-latest.json');

function isVarsitySeason(date = new Date()) {
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return (m === 11 && d >= 15) || m === 12 || m === 1 || m === 2 || (m === 3 && d <= 10);
}

async function fetchWithPlaywright(url) {
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      locale: 'en-US'
    });
    const page = await context.newPage();
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    const status = resp ? resp.status() : 0;
    const html = await page.content();
    if (status >= 400 || !html || html.length < 500) {
      throw new Error(`HTTP ${status} (${html ? html.length : 0} bytes)`);
    }
    return html;
  } finally {
    await browser.close();
  }
}

async function main() {
  const force = process.env.FORCE_SYNC === '1';
  if (!force && !isVarsitySeason()) {
    console.log('Off-season (Mar 11 – Nov 14): skipping scheduled CNY sync.');
    return;
  }

  let existing = { ok: true, source: 'github-actions-standby', syncedAt: null, boys: null, girls: null };
  try {
    existing = JSON.parse(await fs.readFile(OUT_FILE, 'utf8'));
  } catch {
    // First run
  }

  let boys = null;
  let girls = null;
  const errors = [];

  try {
    const boysHtml = await fetchWithPlaywright(BOYS_URL);
    boys = parseTeamPage(boysHtml, 'boys');
    console.log(`Parsed Boys (#0258): ${boys.roster.length} wrestlers, ${boys.schedule.length} events`);
  } catch (err) {
    errors.push('Boys: ' + (err && err.message ? err.message : String(err)));
    console.warn('Boys fetch failed:', err && err.message ? err.message : err);
  }

  try {
    const girlsHtml = await fetchWithPlaywright(GIRLS_URL);
    girls = parseTeamPage(girlsHtml, 'girls');
    console.log(`Parsed Girls (#0931): ${girls.roster.length} wrestlers, ${girls.schedule.length} events`);
  } catch (err) {
    errors.push('Girls: ' + (err && err.message ? err.message : String(err)));
    console.warn('Girls fetch failed:', err && err.message ? err.message : err);
  }

  if (!boys && !girls) {
    console.warn('No live CNY data retrieved; keeping existing data/cny-latest.json intact.');
    return;
  }

  // Auto-fetch any newly completed dualmeet.php box scores so individual bouts populate automatically!
  const existingBouts = Array.isArray(existing.bouts) ? existing.bouts : [];
  const fetchedBouts = [];
  const seenBoxUrls = new Set(existingBouts.map((b) => b && b.boxScoreUrl).filter(Boolean));
  const candidateDuals = [];
  for (const [div, data] of [['boys', boys], ['girls', girls]]) {
    if (!data || !Array.isArray(data.schedule)) continue;
    for (const ev of data.schedule) {
      if (ev && ev.status === 'completed' && ev.boxScoreUrl && ev.boxScoreUrl.includes('dualmeet.php') && !seenBoxUrls.has(ev.boxScoreUrl)) {
        candidateDuals.push({ div, url: ev.boxScoreUrl });
        seenBoxUrls.add(ev.boxScoreUrl);
      }
    }
  }
  for (const item of candidateDuals.slice(0, 8)) {
    try {
      const boxHtml = await fetchWithPlaywright(item.url);
      const parsedDual = parseDualMeetBoxScore(boxHtml, item.div, item.url);
      if (parsedDual && parsedDual.bouts.length) {
        fetchedBouts.push(...parsedDual.bouts);
        console.log(`Parsed box score (${item.div} vs ${parsedDual.opponent}): ${parsedDual.bouts.length} bouts`);
      }
    } catch (err) {
      console.warn('Box score fetch skipped:', item.url, err && err.message ? err.message : err);
    }
  }
  const mergedBouts = [...fetchedBouts, ...existingBouts].slice(0, 500);

  const payload = {
    ok: true,
    source: 'github-actions-static',
    syncedAt: new Date().toISOString(),
    boys: boys || existing.boys || null,
    girls: girls || existing.girls || null,
    bouts: mergedBouts,
    warnings: errors.length ? errors : undefined
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log('Wrote updated snapshot to data/cny-latest.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
