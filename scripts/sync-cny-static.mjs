/**
 * Schenectady Patriots Wrestling — CNY Wrestling static sync
 *
 * Runs from GitHub Actions (or from any computer: `npm run sync:cny`) and writes
 *   data/cny-latest.json  — rosters, schedules, box-score bouts (what the site displays)
 *   data/cny-status.json  — honest health report (what the site's freshness badge reads)
 *
 * Why this was rewritten:
 *   - cnywrestling.com blocks many cloud/datacenter IPs (HTTP 403 / 511 / bot challenge).
 *     The old script printed a warning and exited 0, so the workflow looked green while
 *     nothing updated. Now a block is detected, recorded, and the run FAILS (GitHub emails you).
 *   - A page that loads but parses to nothing (site layout change) used to overwrite good
 *     data with an empty roster. Now it is rejected.
 *   - Box scores that failed to download were marked "seen" and never retried. Now only
 *     successfully parsed box scores are marked seen; failures retry (up to MAX_SID_ATTEMPTS).
 *   - It used to rewrite the file every run (new timestamp), forcing a deploy twice a day.
 *     Now it commits only when data changes, plus one "still healthy" heartbeat per day.
 *
 * Ways to get around an IP block (pick one, see README):
 *   1. Run this script on a home/school computer (residential IP) — `npm run sync:cny`.
 *   2. Use a self-hosted GitHub runner on that computer (set repo variable CNY_RUNNER=self-hosted).
 *   3. Set repo secrets CNY_PROXY_SERVER / CNY_PROXY_USER / CNY_PROXY_PASS to route Playwright through a proxy.
 *
 * Polite by design: 6–9s between requests, only the two team pages + new box scores (max 5/run).
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOYS_URL as DEFAULT_BOYS_URL, GIRLS_URL as DEFAULT_GIRLS_URL, parseTeamPage, parseDualMeetBoxScore } from '../netlify/functions/_lib/cny-parser.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.CNY_DATA_DIR ? path.resolve(process.env.CNY_DATA_DIR) : path.resolve(__dirname, '../data');
const OUT_FILE = path.join(DATA_DIR, 'cny-latest.json');
const STATUS_FILE = path.join(DATA_DIR, 'cny-status.json');

const BOYS_URL = process.env.CNY_BOYS_URL || DEFAULT_BOYS_URL;
const GIRLS_URL = process.env.CNY_GIRLS_URL || DEFAULT_GIRLS_URL;
const FAST = process.env.CNY_FAST === '1'; // tests only: skip polite delays
const MAX_BOXSCORES_PER_RUN = 5;
const MAX_SID_ATTEMPTS = 6;
const MIN_ROSTER = 3; // fewer than this = layout change / error page, not a real roster

// Pre-seeded dual meet SIDs already baked into the site so we never re-fetch them
const BAKED_SIDS = ['59', '84', '128', '237', '1102', '1107', '1111', '1116', '1120'];

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const HEADERS = {
  'User-Agent': UA,
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9'
};

class CnyBlockedError extends Error {
  constructor(msg, status) { super(msg); this.name = 'CnyBlockedError'; this.status = status || 0; }
}

function isVarsitySeason(date = new Date()) {
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return (m === 11 && d >= 15) || m === 12 || m === 1 || m === 2 || (m === 3 && d <= 10);
}

const extractSid = (url) => (String(url || '').match(/[?&]sid=(\d+)/i) || [])[1] || '';

function politeDelay(minMs = 6000, maxMs = 9000) {
  if (FAST) return Promise.resolve();
  const ms = Math.floor(minMs + Math.random() * (maxMs - minMs));
  console.log(`Polite delay: ${(ms / 1000).toFixed(1)}s…`);
  return new Promise((r) => setTimeout(r, ms));
}

async function readJson(file, fallback) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); } catch { return fallback; }
}

function looksBlocked(status, html) {
  if ([401, 403, 407, 429, 451, 503, 511].includes(status)) return `HTTP ${status}`;
  const head = String(html || '').slice(0, 6000);
  if (/just a moment|attention required|cf-browser-verification|captcha|access denied|request blocked|network authentication required|incapsula|sucuri|pardon our interruption/i.test(head) &&
      !/wrestler\.php\?id=/i.test(html)) return 'bot challenge page';
  return '';
}

// ---- Transport: plain fetch first (fast; works from home/school IPs), Playwright second (real browser, optional proxy)
let _browser = null;
let _context = null;

async function getContext() {
  if (_context) return _context;
  const { chromium } = await import('playwright-core');
  _browser = await chromium.launch({ headless: true });
  const proxy = process.env.CNY_PROXY_SERVER
    ? { server: process.env.CNY_PROXY_SERVER, username: process.env.CNY_PROXY_USER || undefined, password: process.env.CNY_PROXY_PASS || undefined }
    : undefined;
  _context = await _browser.newContext({
    userAgent: UA, locale: 'en-US', proxy,
    extraHTTPHeaders: { 'Accept': HEADERS.Accept, 'Accept-Language': HEADERS['Accept-Language'] }
  });
  return _context;
}

async function viaFetch(url) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(25000) });
  const html = await res.text();
  const blocked = looksBlocked(res.status, html);
  if (blocked) throw new CnyBlockedError(blocked, res.status);
  if (!res.ok || html.length < 500) throw new Error(`HTTP ${res.status} (${html.length} bytes)`);
  return html;
}

async function viaBrowser(url) {
  const ctx = await getContext();
  const page = await ctx.newPage();
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    const status = resp ? resp.status() : 0;
    const html = await page.content();
    const blocked = looksBlocked(status, html);
    if (blocked) throw new CnyBlockedError(blocked, status);
    if (status >= 400 || html.length < 500) throw new Error(`HTTP ${status} (${html.length} bytes)`);
    return html;
  } finally {
    await page.close().catch(() => {});
  }
}

async function fetchPage(url) {
  const forceBrowser = Boolean(process.env.CNY_PROXY_SERVER) || process.env.CNY_TRANSPORT === 'browser';
  let firstErr = null;
  if (!forceBrowser) {
    try { return await viaFetch(url); } catch (e) { firstErr = e; console.warn(`  fetch failed (${e.message}); trying real browser…`); }
  }
  try {
    return await viaBrowser(url);
  } catch (e) {
    // Prefer reporting a block over a generic "playwright missing" message
    if (firstErr instanceof CnyBlockedError && !(e instanceof CnyBlockedError)) throw firstErr;
    throw e;
  }
}

function validateTeam(team, label) {
  if (!team) return 'no data';
  if (!Array.isArray(team.roster) || team.roster.length < MIN_ROSTER) {
    return `page loaded but only ${team.roster ? team.roster.length : 0} wrestlers parsed (site layout may have changed)`;
  }
  return '';
}

// Compare two payloads ignoring volatile fields
function sameData(a, b) {
  const strip = (p) => JSON.stringify({ boys: p && p.boys, girls: p && p.girls, bouts: p && p.bouts });
  return strip(a) === strip(b);
}

async function writeStatus(prev, next, { dataChanged }) {
  const today = new Date().toISOString().slice(0, 10);
  const prevDay = prev.verifiedAt ? String(prev.verifiedAt).slice(0, 10) : '';
  const stateChanged = prev.ok !== next.ok || prev.blocked !== next.blocked || prev.message !== next.message;
  const heartbeatDue = next.ok && prevDay !== today;
  if (!dataChanged && !stateChanged && !heartbeatDue) {
    console.log('Status unchanged — nothing to write (avoids needless deploys).');
    return;
  }
  await fs.writeFile(STATUS_FILE, JSON.stringify(next, null, 2) + '\n', 'utf8');
  console.log('Wrote data/cny-status.json');
}

async function main() {
  const force = process.env.FORCE_SYNC === '1';
  if (!force && !isVarsitySeason()) {
    console.log('Off-season (Mar 11 – Nov 14): skipping scheduled CNY sync.');
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });

  const existing = await readJson(OUT_FILE, { ok: true, boys: null, girls: null, bouts: [], fetchedSids: BAKED_SIDS });
  const prevStatus = await readJson(STATUS_FILE, {});
  const existingBouts = Array.isArray(existing.bouts) ? existing.bouts : [];
  const seenSids = new Set([
    ...BAKED_SIDS,
    ...(Array.isArray(existing.fetchedSids) ? existing.fetchedSids : []),
    ...existingBouts.map((b) => extractSid(b && b.boxScoreUrl)).filter(Boolean)
  ]);
  const sidAttempts = { ...(existing.sidAttempts || {}) };

  const errors = [];
  let blocked = false;
  let boys = null;
  let girls = null;
  const newBouts = [];

  try {
    for (const [label, url, div] of [['Boys', BOYS_URL, 'boys'], ['Girls', GIRLS_URL, 'girls']]) {
      try {
        const html = await fetchPage(url);
        const team = parseTeamPage(html, div);
        const problem = validateTeam(team, label);
        if (problem) throw new Error(problem);
        if (div === 'boys') boys = team; else girls = team;
        console.log(`Parsed ${label}: ${team.roster.length} wrestlers, ${team.schedule.length} events, record ${team.teamRecord || '?'}`);
      } catch (err) {
        if (err instanceof CnyBlockedError) blocked = true;
        errors.push(`${label}: ${err.message}`);
        console.warn(`${label} failed: ${err.message}`);
      }
      if (div === 'boys') await politeDelay();
    }

    // New completed dual meets we have not ingested yet
    const candidates = [];
    for (const [div, data] of [['boys', boys], ['girls', girls]]) {
      for (const ev of (data && data.schedule) || []) {
        if (!ev || ev.status !== 'completed' || !/dualmeet\.php/.test(ev.boxScoreUrl || '')) continue;
        const sid = extractSid(ev.boxScoreUrl);
        if (!sid || seenSids.has(sid) || (sidAttempts[sid] || 0) >= MAX_SID_ATTEMPTS) continue;
        if (!candidates.some((c) => c.sid === sid)) candidates.push({ div, sid, url: ev.boxScoreUrl });
      }
    }
    for (const item of candidates.slice(0, MAX_BOXSCORES_PER_RUN)) {
      await politeDelay();
      try {
        const html = await fetchPage(item.url);
        const parsed = parseDualMeetBoxScore(html, item.div, item.url);
        if (!parsed || !parsed.bouts.length) throw new Error('no bouts parsed (box score may not be posted yet)');
        newBouts.push(...parsed.bouts);
        seenSids.add(item.sid);           // only mark seen on success
        delete sidAttempts[item.sid];
        console.log(`New box score sid=${item.sid} (${item.div} vs ${parsed.opponent}): ${parsed.bouts.length} bouts`);
      } catch (err) {
        sidAttempts[item.sid] = (sidAttempts[item.sid] || 0) + 1;
        console.warn(`Box score sid=${item.sid} will retry next run (attempt ${sidAttempts[item.sid]}): ${err.message}`);
        if (err instanceof CnyBlockedError) blocked = true;
      }
    }
  } finally {
    if (_browser) await _browser.close().catch(() => {});
  }

  const nowIso = new Date().toISOString();

  // ---- Total failure: keep good data, record why, fail the run so GitHub emails the coach
  if (!boys && !girls) {
    const message = blocked
      ? 'cnywrestling.com is blocking this server (bot/IP block). Run the sync from a home or school computer — see README "If CNY blocks the cloud".'
      : 'Could not read CNY Wrestling: ' + errors.join(' | ');
    await writeStatus(prevStatus, {
      ok: false, blocked, message,
      verifiedAt: prevStatus.verifiedAt || null,
      lastSuccess: prevStatus.lastSuccess || existing.syncedAt || null,
      errors
    }, { dataChanged: false });
    console.error('SYNC FAILED — existing data kept. ' + message);
    process.exit(1);
  }

  // ---- Success (full or partial)
  const seenBoutKeys = new Set();
  const mergedBouts = [...newBouts, ...existingBouts].filter((b) => {
    const k = [b.division, b.date, b.weight, String(b.wrestler).toLowerCase(), String(b.opponent || '').toLowerCase()].join('|');
    if (seenBoutKeys.has(k)) return false;
    seenBoutKeys.add(k);
    return true;
  }).slice(0, 500);

  const candidate = {
    ok: true,
    source: 'github-actions-polite-static',
    syncedAt: existing.syncedAt,
    fetchedSids: Array.from(seenSids),
    sidAttempts: Object.keys(sidAttempts).length ? sidAttempts : undefined,
    boys: boys || existing.boys || null,
    girls: girls || existing.girls || null,
    bouts: mergedBouts
  };
  const dataChanged = !sameData(candidate, existing) || JSON.stringify(candidate.fetchedSids) !== JSON.stringify(existing.fetchedSids || []);
  if (dataChanged) {
    candidate.syncedAt = nowIso;
    await fs.writeFile(OUT_FILE, JSON.stringify(candidate, null, 2) + '\n', 'utf8');
    console.log(`Updated data/cny-latest.json (${newBouts.length} new bouts)`);
  } else {
    console.log('CNY data unchanged.');
  }

  await writeStatus(prevStatus, {
    ok: true,
    blocked: false,
    partial: errors.length ? true : undefined,
    message: errors.length ? 'Partial sync: ' + errors.join(' | ') : '',
    verifiedAt: nowIso,
    lastSuccess: dataChanged ? nowIso : (prevStatus.lastSuccess || existing.syncedAt || nowIso),
    errors: errors.length ? errors : undefined
  }, { dataChanged });

}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
