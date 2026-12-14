/**
 * Schenectady Patriots Wrestling — multi-season athlete history sync.
 *
 * Uses only public CNY Wrestling athlete history pages. No login, paywall,
 * CAPTCHA, or anti-bot challenge is bypassed. When CNY is unavailable, the
 * last good snapshot is retained and the status file records the failure.
 *
 * Inputs:
 *   data/wrestler-index.json  — current site roster + known verified profile links
 *   data/cny-latest.json      — refreshed CNY roster with additional profile URLs
 *
 * Outputs:
 *   data/wrestler-career-history.json
 *   data/wrestler-career-history-status.json
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCareerMatches } from '../netlify/functions/_lib/career-parser.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data');
const INDEX_FILE = path.join(DATA, 'wrestler-index.json');
const CNY_FILE = path.join(DATA, 'cny-latest.json');
const OUT_FILE = path.join(DATA, 'wrestler-career-history.json');
const STATUS_FILE = path.join(DATA, 'wrestler-career-history-status.json');
const BATCH_SIZE = Number.parseInt(process.env.CAREER_HISTORY_BATCH_SIZE || '24', 10);
const REQUEST_TIMEOUT_MS = 12000;
const MIN_DELAY_MS = Number.parseInt(process.env.CAREER_HISTORY_DELAY_MS || '1200', 10);
const UA = 'SchenectadyPatriotsWrestlingHistorySync/1.0 (+public athlete results; respectful low-rate fetch)';

async function readJson(file, fallback) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch { return fallback; }
}
async function writeJson(file, payload) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(payload, null, 2) + '\n', 'utf8');
}
function decodeEntities(value) {
  return String(value || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function stripTags(value) { return decodeEntities(String(value || '').replace(/<[^>]+>/g, ' ')); }
function toDisplayName(value) {
  const raw = String(value || '').trim();
  if (!raw.includes(',')) return raw;
  const [last, ...first] = raw.split(',');
  return `${first.join(' ').trim()} ${last.trim()}`.trim();
}
function slugify(value) {
  return toDisplayName(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function allowedCnyProfileUrl(raw) {
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' && url.hostname.toLowerCase().replace(/^www\./, '') === 'cnywrestling.com' &&
      /^\/(?:[a-z]{1,4})\/results\/wrestler\.php$/i.test(url.pathname) && /^\d+$/.test(url.searchParams.get('id') || '');
  } catch { return false; }
}
function profileId(raw) {
  try { return new URL(raw).searchParams.get('id') || ''; } catch { return ''; }
}
async function fetchPublicProfile(url) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': UA,
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.8'
    },
    redirect: 'follow',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if ([401, 403, 407, 429, 451, 503, 511].includes(response.status)) {
    const err = new Error(`CNY returned HTTP ${response.status}; public page is not accessible from this runner.`);
    err.blocked = true;
    throw err;
  }
  if (!response.ok) throw new Error(`CNY returned HTTP ${response.status}`);
  const html = await response.text();
  if (html.length < 400 || /captcha|cloudflare|please wait|browser verification/i.test(html.slice(0, 5000))) {
    const err = new Error('CNY returned a verification or incomplete page; no access-control bypass attempted.');
    err.blocked = true;
    throw err;
  }
  return html;
}
function mergeRoster(index, cny) {
  const bySlug = new Map();
  for (const w of (index.wrestlers || [])) {
    const slug = w.slug || slugify(w.name);
    if (!slug) continue;
    bySlug.set(slug, { ...w, slug, cnyUrl: w.cnyUrl || '' });
  }
  for (const division of ['boys', 'girls']) {
    const roster = cny?.[division]?.roster;
    if (!Array.isArray(roster)) continue;
    for (const w of roster) {
      const slug = slugify(w.name);
      if (!slug) continue;
      const old = bySlug.get(slug) || { slug, name: w.name, division, grade: w.grade || null, cnyUrl: '' };
      bySlug.set(slug, {
        ...old,
        name: w.name || old.name,
        division,
        grade: w.grade || old.grade || null,
        weight: w.weight || old.weight || '',
        currentRecord: w.record || old.currentRecord || '',
        cnyUrl: w.cnyUrl || old.cnyUrl || ''
      });
    }
  }
  return [...bySlug.values()].sort((a, b) => a.division.localeCompare(b.division) || a.name.localeCompare(b.name));
}
function getCurrentSeason() {
  const now = new Date();
  const year = now.getUTCFullYear();
  const start = now.getUTCMonth() >= 6 ? year : year - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`;
}

async function main() {
  const index = await readJson(INDEX_FILE, { wrestlers: [] });
  const cny = await readJson(CNY_FILE, {});
  const previous = await readJson(OUT_FILE, { ok: true, source: 'CNY Wrestling', profiles: {} });
  const oldStatus = await readJson(STATUS_FILE, {});
  const wrestlers = mergeRoster(index, cny);
  const candidates = wrestlers.filter((w) => w.cnyUrl && allowedCnyProfileUrl(w.cnyUrl));
  if (!candidates.length) {
    await writeJson(STATUS_FILE, {
      ok: false, blocked: false, message: 'No verified public CNY athlete profile URLs are available yet. A successful team roster sync will add profile URLs.',
      rosterCount: wrestlers.length, linkedProfileCount: 0, processedThisRun: 0,
      verifiedAt: oldStatus.verifiedAt || null
    });
    console.log('No verified CNY wrestler profile URLs available; preserved existing history.');
    return;
  }

  const profiles = { ...(previous.profiles || {}) };
  const cursor = Number.isFinite(Number(oldStatus.nextIndex)) ? Number(oldStatus.nextIndex) % candidates.length : 0;
  const batch = [];
  for (let i = 0; i < Math.min(BATCH_SIZE, candidates.length); i++) batch.push(candidates[(cursor + i) % candidates.length]);

  let successful = 0;
  let blocked = false;
  const errors = [];
  for (let i = 0; i < batch.length; i++) {
    const wrestler = batch[i];
    try {
      if (i) await new Promise((resolve) => setTimeout(resolve, MIN_DELAY_MS));
      const html = await fetchPublicProfile(wrestler.cnyUrl);
      const seasons = parseCareerMatches(html);
      const totalBouts = seasons.reduce((sum, season) => sum + season.bouts.length, 0);
      const id = profileId(wrestler.cnyUrl);
      const existing = profiles[wrestler.slug] || {};
      // Only replace an existing verified history when the new page yielded usable records,
      // or when there genuinely are no season rows on an otherwise valid athlete page.
      if (totalBouts || !existing.seasons?.length) {
        profiles[wrestler.slug] = {
          wrestler: toDisplayName(wrestler.name),
          slug: wrestler.slug,
          division: wrestler.division,
          cnyWrestlerId: id,
          source: 'CNY Wrestling',
          sourceUrl: wrestler.cnyUrl,
          syncedAt: new Date().toISOString(),
          seasonCount: seasons.length,
          totalBouts,
          seasons
        };
      } else {
        profiles[wrestler.slug] = { ...existing, lastCheckedAt: new Date().toISOString(), sourceUrl: wrestler.cnyUrl };
      }
      successful++;
      console.log(`${wrestler.name}: ${seasons.length} seasons / ${totalBouts} bouts`);
    } catch (error) {
      if (error.blocked) blocked = true;
      errors.push(`${wrestler.name}: ${error.message}`);
      console.warn(`${wrestler.name}: ${error.message}`);
    }
  }

  // Keep the source index current as future CNY syncs discover additional exact URLs.
  const indexBySlug = new Map((index.wrestlers || []).map((w) => [w.slug || slugify(w.name), w]));
  for (const w of wrestlers) indexBySlug.set(w.slug, { ...(indexBySlug.get(w.slug) || {}), ...w });
  await writeJson(INDEX_FILE, {
    ok: true,
    season: getCurrentSeason(),
    source: 'Site roster + current CNY team roster + verified athlete profile links',
    syncedAt: new Date().toISOString(),
    wrestlers: [...indexBySlug.values()].sort((a, b) => a.division.localeCompare(b.division) || a.name.localeCompare(b.name))
  });

  const now = new Date().toISOString();
  const profileCount = Object.keys(profiles).length;
  const totalBouts = Object.values(profiles).reduce((sum, profile) => sum + (Array.isArray(profile?.seasons) ? profile.seasons.reduce((seasonSum, season) => seasonSum + (Array.isArray(season.bouts) ? season.bouts.length : 0), 0) : 0), 0);
  await writeJson(OUT_FILE, {
    ok: true,
    source: 'CNY Wrestling public athlete career pages',
    syncedAt: now,
    rosterCount: wrestlers.length,
    linkedProfileCount: candidates.length,
    cachedProfileCount: profileCount,
    profileCount,
    boutCount: totalBouts,
    coverageNote: `${profileCount} verified public athlete profiles currently cached with ${totalBouts.toLocaleString('en-US')} bout rows. CNY high-school match history only; off-season results are sourced separately from public event and news pages, and missing records are not inferred.`,
    profiles
  });

  const nextIndex = (cursor + batch.length) % candidates.length;
  const message = successful
    ? `Checked ${successful} of ${batch.length} profiles this run; ${profileCount} verified athlete histories and ${totalBouts.toLocaleString('en-US')} bout rows are retained in the archive.`
    : (errors[0] || 'No profiles could be checked.');
  await writeJson(STATUS_FILE, {
    ok: successful > 0 || profileCount > 0,
    blocked,
    message,
    rosterCount: wrestlers.length,
    linkedProfileCount: candidates.length,
    cachedProfileCount: profileCount,
    profileCount,
    totalBouts,
    processedThisRun: successful,
    failedThisRun: batch.length - successful,
    nextIndex,
    lastAttemptAt: now,
    verifiedAt: successful > 0 ? now : (oldStatus.verifiedAt || null),
    errors: errors.slice(0, 8)
  });
  console.log(`Career history sync complete: ${successful}/${batch.length} succeeded; ${candidates.length} profiles linked; ${profileCount} histories cached.`);
}

main().catch(async (error) => {
  console.error(error);
  await writeJson(STATUS_FILE, {
    ok: false, blocked: Boolean(error.blocked), message: String(error?.message || error),
    verifiedAt: new Date().toISOString()
  });
  process.exit(1);
});
