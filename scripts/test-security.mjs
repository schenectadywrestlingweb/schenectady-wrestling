import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);

// 1. Manual-Update Architecture & Explicit Backend Endpoint Checks
const fnFiles = (await fs.readdir(new URL('netlify/functions', root))).filter((f) => f.endsWith('.mjs') || f.endsWith('.js'));
assert.deepEqual(fnFiles.sort(), ['import-results.mjs','notification-signup.mjs','notification-confirm.mjs','notification-unsubscribe.mjs','youth-registration.mjs'].sort(), 'Only the coach importer and family registration/notification endpoints may exist');
assert.equal(existsSync(new URL('.github/workflows', root)), false, 'All auto-update GitHub Actions workflows must remain removed');

const importerSrc = await fs.readFile(new URL('netlify/functions/import-results.mjs', root), 'utf8');
const youthFn = await fs.readFile(new URL('netlify/functions/youth-registration.mjs', root), 'utf8');
const notifyFn = await fs.readFile(new URL('netlify/functions/notification-signup.mjs', root), 'utf8');
const confirmFn = await fs.readFile(new URL('netlify/functions/notification-confirm.mjs', root), 'utf8');
const unsubscribeFn = await fs.readFile(new URL('netlify/functions/notification-unsubscribe.mjs', root), 'utf8');
assert.match(youthFn, /SUPABASE_SERVICE_ROLE_KEY/);
assert.match(youthFn, /TURNSTILE_SECRET_KEY/);
assert.match(youthFn, /participation_acknowledged/);
assert.doesNotMatch(youthFn, /medical_notes/);
assert.match(notifyFn, /SUPABASE_SERVICE_ROLE_KEY/);
assert.match(notifyFn, /Confirm email subscription/);
assert.match(confirmFn, /confirmation_token/);
assert.match(unsubscribeFn, /unsubscribe_token/);
assert.match(importerSrc, /timingSafeEqual/, 'import-results.mjs must use timingSafeEqual for Coach PIN');
for (const domain of ['cnywrestling.com', 'flowrestling.org', 'trackwrestling.com', 'usabracketing.com']) {
  assert.match(importerSrc, new RegExp(domain.replace('.', '\\.')), `import-results.mjs must support ${domain}`);
}

// 2. Zero Hardcoded Coach PIN or PIN Hash Checks
const appSource = await fs.readFile(new URL('assets/js/site-app.js', root), 'utf8');
const indexSource = await fs.readFile(new URL('index.html', root), 'utf8');
for (const [label, src] of [['import-results.mjs', importerSrc], ['site-app.js', appSource], ['index.html', indexSource]]) {
  assert.equal(src.toLowerCase().includes('patriots2026'), false, `Hardcoded default PIN must never appear in ${label}`);
  assert.equal(src.includes('4c4a98372585a7ce22c44c1c51754fb159429dafee1d4709b6995fa2d4d5318c'), false, `Hardcoded PIN hash must never appear in ${label}`);
}
assert.equal(appSource.includes('\x08'), false, 'No corrupted backspace characters allowed in site-app.js');

// 3. Netlify Lockdown & Redirects
const netlifyToml = await fs.readFile(new URL('netlify.toml', root), 'utf8');
assert.match(netlifyToml, /\/api\/import-results/);
assert.doesNotMatch(netlifyToml, /\/api\/(cny-feed|news-feed|vault|health)/, 'removed high-credit /api routes must stay removed');
for (const blocked of ['/README.txt', '/IMPORT_NOTES*.txt', '/package.json', '/scripts/*', '/data/active-roster-stats-*.json']) {
  assert.ok(netlifyToml.includes(blocked), `netlify.toml must block ${blocked}`);
}

const pkg = JSON.parse(await fs.readFile(new URL('package.json', root), 'utf8'));
assert.equal(pkg.dependencies && pkg.dependencies['@netlify/blobs'], undefined, '@netlify/blobs must not be installed');

// 4. Client-Side Coach Functions & One-File Publish JSON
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
  'calcWeightDescent',
  'exportSeasonUpdatesJson',
  'loadPublishedSeasonUpdates',
  'copyLastImportedRecap'
]) {
  assert.match(appSource, new RegExp(`function ${fn}\\(`), `Coach function ${fn} must exist`);
}

const seasonUpdates = JSON.parse(await fs.readFile(new URL('data/season-updates.json', root), 'utf8'));
assert.equal(seasonUpdates.version, 1);
assert.ok(Array.isArray(seasonUpdates.bouts));

// 5. Service Worker Safety Checks
const swSource = await fs.readFile(new URL('sw.js', root), 'utf8');
assert.match(swSource, /CACHE_PREFIX/);
assert.match(swSource, /key\.startsWith\(CACHE_PREFIX\)/);
assert.match(swSource, /fetch\(event\.request, \{ cache: 'no-cache' \}\)/);
assert.match(swSource, /url\.pathname\.startsWith\('\/api\/'\)/);

// 6. Data Integrity Checks
const archive = JSON.parse(await fs.readFile(new URL('data/wrestler-career-history.json', root), 'utf8'));
const archiveProfiles = Object.values(archive.profiles || {});
const actualBoutRows = archiveProfiles.reduce((sum, p) => sum + (p.seasons || []).reduce((s, season) => s + (Array.isArray(season.bouts) ? season.bouts.length : 0), 0), 0);
assert.equal(archive.profileCount, archiveProfiles.length);
assert.equal(archive.cachedProfileCount, archiveProfiles.length);
assert.equal(archive.boutCount, actualBoutRows);

const newsJson = JSON.parse(await fs.readFile(new URL('data/news-latest.json', root), 'utf8'));
assert.ok(Array.isArray(newsJson.articles) && newsJson.articles.length >= 20, 'news-latest.json must retain verified articles');

// 7. Live Unit Tests: Netlify-only COACH_PIN + CNY Wrestling Server & Client Paste Parsers
const { default: importHandler } = await import(new URL('netlify/functions/import-results.mjs', root));

const prevPin = process.env.COACH_PIN;
delete process.env.COACH_PIN;
const rUnset = await importHandler(new Request('https://schenectadywrestling.com/api/import-results', {
  method: 'POST', headers: { 'x-coach-pin': 'anything' }, body: JSON.stringify({ action: 'verify' })
}));
assert.equal(rUnset.status, 503, 'Unset COACH_PIN must return 503');

process.env.COACH_PIN = 'GuardrailPin99';
const rWrong = await importHandler(new Request('https://schenectadywrestling.com/api/import-results', {
  method: 'POST', headers: { 'x-coach-pin': 'wrongpin' }, body: JSON.stringify({ action: 'verify' })
}));
assert.equal(rWrong.status, 401, 'Wrong COACH_PIN must return 401');

const rVerify = await importHandler(new Request('https://schenectadywrestling.com/api/import-results', {
  method: 'POST', headers: { 'x-coach-pin': 'GuardrailPin99' }, body: JSON.stringify({ action: 'verify' })
}));
assert.equal(rVerify.status, 200, 'Correct COACH_PIN verify must return 200');

const cnySampleText = `
NISKAYUNA-SCHENECTADY 43 AVERILL PARK 20
Tuesday, December 22, 2026 @ Averill Park
• 095 No Match
100 Gemma Odonnell (Averill Park) fft
110 Hannah Eggert (Niskayuna-Schenectady) pin Gabriella Cavaretta (Averill Park) 1:52
115 Charlotte Blair (Niskayuna-Schenectady) pin Katelynn Lecuyer (Averill Park) 0:46
120 Alexcya Polk (Niskayuna-Schenectady) tf Abby Reynolds (Averill Park) 10-0
125 Annabella Pigeon (Niskayuna-Schenectady) pin Eifrid Catlin (Averill Park) 1:14
130 Abigail Meissner (Averill Park) pin Eva Meshkov (Niskayuna-Schenectady) 4:09
135 Aaliyah Pigeon (Niskayuna-Schenectady) tf Charlotte Tague (Averill Park) 10-0
140 Isabel Moore (Averill Park) pin Amy Erikson (Niskayuna-Schenectady) 5:29
145 Natalie Neil (Niskayuna-Schenectady) fft
155 Davia Brown (Niskayuna-Schenectady) pin Keating Hansen (Averill Park) 0:41
170 Alexa Harte (Averill Park) pin Caitlin Oppong (Niskayuna-Schenectady) 0:37
190 Mandeep Riar (Niskayuna-Schenectady) pin Emma Hankle (Averill Park) 0:13
235 Jade Hanton (Niskayuna-Schenectady) pin Frankie Jane Thomas (Averill Park) 0:27
`;
const cnySampleHtml = '<html><body><h1>NISKAYUNA-SCHENECTADY 43 AVERILL PARK 20</h1>' +
  cnySampleText.split('\n').map((l) => `<tr><td>${l}</td></tr>`).join('') + '</body></html>';

const origFetch = globalThis.fetch;
globalThis.fetch = async () => new Response(cnySampleHtml, { status: 200, headers: { 'Content-Type': 'text/html' } });
try {
  const rParse = await importHandler(new Request('https://schenectadywrestling.com/api/import-results', {
    method: 'POST',
    headers: { 'x-coach-pin': 'GuardrailPin99', 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: 'http://www.cnywrestling.com/ii/results/dualmeet.php?sid=219', division: 'girls' })
  }));
  assert.equal(rParse.status, 200);
  const parsed = await rParse.json();
  assert.equal(parsed.dual?.result, 'W 43–20');
  assert.equal(parsed.bouts.length, 12);
} finally {
  globalThis.fetch = origFetch;
  if (prevPin === undefined) delete process.env.COACH_PIN;
  else process.env.COACH_PIN = prevPin;
}

// Client paste parser unit test
const pStart = appSource.indexOf('function parsePastedResultsBoxScore()');
const pEnd = appSource.indexOf('let lastImportedRecapPayload = null;');
let pastedOut = null;
const pasteRunner = new Function('document', 'showToast', 'normalizeResultsUrl', 'detectResultsProvider', 'applyImportedBoxScore', 'showRecapForPayload',
  appSource.slice(pStart, pEnd) + '\nparsePastedResultsBoxScore();'
);
const fakeEls = {
  'dri-paste-text': { value: cnySampleText },
  'dri-paste-event': { value: '' },
  'dri-division': { value: 'girls' },
  'dri-url': { value: 'http://www.cnywrestling.com/ii/results/dualmeet.php?sid=219' },
  'dri-status': { classList: { remove() {} }, className: '', textContent: '' }
};
pasteRunner(
  { getElementById: (id) => fakeEls[id] || null },
  () => {},
  (u) => u,
  () => 'CNY Wrestling',
  (payload) => { pastedOut = payload; return { added: payload.bouts.length, skipped: 0, total: payload.bouts.length }; },
  () => {}
);
assert.equal(pastedOut?.dual?.result, 'W 43–20');
assert.equal(pastedOut?.bouts?.length, 12);

const migration = await fs.readFile(new URL('supabase/migrations/0001_patriots_platform.sql', root), 'utf8');
assert.match(migration, /enable row level security/i);
assert.doesNotMatch(migration, /public submit youth registration/i);
assert.match(migration, /staff read youth registrations/i);
assert.match(migration, /families upload pending photos to own folder/i);
assert.match(migration, /staff review photos/i);
const backendConfig = await fs.readFile(new URL('backend-config.js', root), 'utf8');
assert.doesNotMatch(backendConfig, /service_role|sb_secret/i);
assert.match(await fs.readFile(new URL('family-photos.html', root), 'utf8'), /signInWithOtp/);
console.log('Patriots v102 security, registration, photo-review, and archive-import guardrails passed.');
