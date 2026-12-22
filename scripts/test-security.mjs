import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);

// 1. Ultra-Low-Credit Netlify Architecture Checks
const fnFiles = (await fs.readdir(new URL('netlify/functions', root))).filter((f) => f.endsWith('.mjs') || f.endsWith('.js'));
assert.deepEqual(fnFiles, ['import-results.mjs'], 'ONLY the on-demand Coach import-results.mjs function may exist');

const wfFiles = (await fs.readdir(new URL('.github/workflows', root))).filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'));
assert.deepEqual(wfFiles, ['news-sync.yml'], 'ONLY the 24-hour news-sync.yml workflow may exist');

const newsWf = await fs.readFile(new URL('.github/workflows/news-sync.yml', root), 'utf8');
assert.match(newsWf, /cron:\s*'15 11 \* \* \*'/, 'news-sync.yml must run once every 24 hours');
assert.match(newsWf, /git diff --quiet data\/news-latest\.json/, 'news-sync.yml must skip commits/deploys when no new articles are found');

const importerSrc = await fs.readFile(new URL('netlify/functions/import-results.mjs', root), 'utf8');
assert.match(importerSrc, /timingSafeEqual/, 'import-results.mjs must use timingSafeEqual for Coach PIN');
for (const domain of ['cnywrestling.com', 'flowrestling.org', 'trackwrestling.com', 'usabracketing.com']) {
  assert.match(importerSrc, new RegExp(domain.replace('.', '\\.')), `import-results.mjs must support ${domain}`);
}

const netlifyToml = await fs.readFile(new URL('netlify.toml', root), 'utf8');
assert.match(netlifyToml, /\/api\/import-results/);
assert.doesNotMatch(netlifyToml, /\/api\/(cny-feed|news-feed|vault|health)/, 'removed high-credit /api routes must stay removed');

const pkg = JSON.parse(await fs.readFile(new URL('package.json', root), 'utf8'));
assert.equal(pkg.dependencies && pkg.dependencies['@netlify/blobs'], undefined, '@netlify/blobs must not be installed');

// 2. Client-Side & Coach Command Center Checks
const appSource = await fs.readFile(new URL('assets/js/site-app.js', root), 'utf8');
const indexSource = await fs.readFile(new URL('index.html', root), 'utf8');
assert.doesNotMatch(appSource, /\/api\/(cny-feed|news-feed|vault|health)/, 'public high-credit /api calls must remain removed');
assert.match(appSource, /\/api\/import-results/, 'Coach Panel must wire to /api/import-results');
assert.doesNotMatch(indexSource, /assets\/js\/offseason-dashboard\.js/);

for (const fn of [
  'importDirectResultsUrl',
  'applyImportedBoxScore',
  'parsePastedResultsBoxScore',
  'renderImportedLinksList',
  'renderCoachDashboardOverview',
  'addQuickBoutEntry',
  'saveWrestlerEdit',
  'initDualCalculator',
  'calcWeightDescent'
]) {
  assert.match(appSource, new RegExp(`function ${fn}\\(`), `Coach function ${fn} must exist`);
}

// 3. Service Worker Safety Checks
const swSource = await fs.readFile(new URL('sw.js', root), 'utf8');
assert.match(swSource, /CACHE_PREFIX/);
assert.match(swSource, /key\.startsWith\(CACHE_PREFIX\)/);
assert.match(swSource, /fetch\(event\.request, \{ cache: 'no-cache' \}\)/);
assert.match(swSource, /url\.pathname\.startsWith\('\/api\/'\)/);

// 4. Data Integrity Checks
const archive = JSON.parse(await fs.readFile(new URL('data/wrestler-career-history.json', root), 'utf8'));
const archiveProfiles = Object.values(archive.profiles || {});
const actualBoutRows = archiveProfiles.reduce((sum, p) => sum + (p.seasons || []).reduce((s, season) => s + (Array.isArray(season.bouts) ? season.bouts.length : 0), 0), 0);
assert.equal(archive.profileCount, archiveProfiles.length);
assert.equal(archive.cachedProfileCount, archiveProfiles.length);
assert.equal(archive.boutCount, actualBoutRows);

const newsJson = JSON.parse(await fs.readFile(new URL('data/news-latest.json', root), 'utf8'));
assert.ok(Array.isArray(newsJson.articles) && newsJson.articles.length >= 20, 'news-latest.json must retain verified articles');

console.log('Ultra-low-credit architecture, Direct Box Score Importer (CNY/Flo/Track/USA Bracketing), 24h News Sync, and integrity tests passed.');
