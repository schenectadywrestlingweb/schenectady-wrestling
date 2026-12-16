import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {
  VaultStorageError,
  readJson,
  writeJson,
  buildDonorsCsv,
  buildAlumniCsv,
  buildOffSeasonCsv,
  normalizeOffSeasonMatch,
  projectCoachOnlyVaultCollections
} from '../netlify/functions/_lib/vault-store.mjs';
import { coachPinIsConfigured, isValidCoachPin } from '../netlify/functions/_lib/coach-auth.mjs';
import { checkRateLimit } from '../netlify/functions/_lib/rate-limit.mjs';

class MemoryStore {
  constructor() { this.values = new Map(); }
  async get(key) { return this.values.has(key) ? structuredClone(this.values.get(key)) : null; }
  async setJSON(key, value) { this.values.set(key, structuredClone(value)); }
}

// Missing keys are a valid empty-state fallback; storage errors are never treated as empty data.
const store = new MemoryStore();
assert.deepEqual(await readJson(store, 'empty', []), []);
await assert.rejects(() => readJson(null, 'missing', []), VaultStorageError);
await assert.rejects(() => readJson({ get: async () => { throw new Error('offline'); } }, 'broken', []), VaultStorageError);
await assert.rejects(() => writeJson(null, 'broken', {}), VaultStorageError);
await assert.rejects(() => writeJson({ setJSON: async () => { throw new Error('offline'); } }, 'broken', {}), VaultStorageError);

// Pending donor details and backup metadata remain private without a valid Coach PIN.
const privateVaultState = {
  donors: {
    pending: [{ id: 'pending_1', name: 'Private Family', amount: 75, donorType: 'individual', contact: 'private@example.com', fund: 'Wrestling', note: 'Please call' }],
    approved: [{ id: 'approved_1', name: 'Private Family', amount: 75, donorType: 'individual', contact: 'private@example.com', fund: 'Wrestling', note: 'Please call' }]
  },
  backupIndex: [{ id: 'backup_1', createdAt: '2026-12-14T12:00:00.000Z', totalApprovedDollars: 12345 }]
};
const publicVaultProjection = projectCoachOnlyVaultCollections(privateVaultState, false);
assert.deepEqual(publicVaultProjection.pendingPledges, []);
assert.deepEqual(publicVaultProjection.backups, []);
const coachVaultProjection = projectCoachOnlyVaultCollections(privateVaultState, true);
assert.equal(coachVaultProjection.pendingPledges.length, 1);
assert.equal(coachVaultProjection.pendingPledges[0].contact, 'private@example.com', 'coach-only pledge review must retain private contact details');
assert.equal(coachVaultProjection.approvedPledges[0].contact, 'private@example.com', 'coach-only approved records must retain private contact details');
assert.equal(coachVaultProjection.backups.length, 1);

// CSV formula injection is neutralized in user-controlled cells, including leading whitespace.
const donorCsv = buildDonorsCsv({
  approved: [{ donorType: 'business', id: '1', name: '  =HYPERLINK("https://evil.example")', amount: 25, fund: '+SUM(1,1)', freq: 'One-Time', contact: '@cmd', showContactPublic: false, note: '-2+3' }],
  pending: []
});
assert.match(donorCsv, /"'  =HYPERLINK/);
assert.match(donorCsv, /"'\+SUM/);
assert.match(donorCsv, /"'@cmd/);
assert.match(donorCsv, /"'-2\+3/);
const alumniCsv = buildAlumniCsv([{ name: '=1+1', roles: [], contact: '', note: '', createdAt: '' }]);
assert.match(alumniCsv, /"'=1\+1"/);

// Off-season result normalization enforces realistic win-type subtotals and exports them.
const offseasonEntry = normalizeOffSeasonMatch({
  id: 'os_test_1', wrestler: 'Test Athlete', division: 'Boys Varsity/JV', year: 2026,
  eventDate: '2026-07-18', provider: 'FloWrestling', style: 'Freestyle', eventName: 'Test Fargo',
  ageGroup: '16U', weightClass: '132 lbs', matches: 5, wins: 4, pinWins: 2,
  techFallWins: 1, majorDecisionWins: 1, placement: '3rd place', eventUrl: 'https://example.com/results'
});
assert.equal(offseasonEntry.losses, 1);
assert.equal(offseasonEntry.competitionPeriod, 'off-season');
assert.equal(offseasonEntry.eventDate, '2026-07-18');
const girlsInSeasonFs = normalizeOffSeasonMatch({
  id: 'os_girls_inseason', wrestler: 'Test Girl', division: 'Girls Co-Op', year: 2026,
  eventDate: '2026-12-12', provider: 'FloWrestling', style: 'Freestyle', competitionPeriod: 'in-season',
  eventName: 'Girls In-Season Freestyle Duals', ageGroup: 'High School', matches: 3, wins: 2
});
assert.equal(girlsInSeasonFs.competitionPeriod, 'in-season');
assert.equal(normalizeOffSeasonMatch({
  wrestler: 'Wrong Category', division: 'Boys Varsity/JV', year: 2026, style: 'Freestyle',
  competitionPeriod: 'in-season', matches: 2, wins: 1
}), null, 'only Girls Co-Op Freestyle can be placed in the in-season freestyle category');
assert.equal(offseasonEntry.pinWins, 2);
assert.equal(offseasonEntry.techFallWins, 1);
assert.equal(normalizeOffSeasonMatch({ wrestler: 'Bad Decimal', year: 2026, matches: 3.7, wins: 2 }), null);
assert.equal(normalizeOffSeasonMatch({ wrestler: 'Bad Date', year: 2026, eventDate: '2026-02-31', matches: 3, wins: 2 }), null);
assert.equal(normalizeOffSeasonMatch({ wrestler: 'Bad Entry', year: 2026, matches: 3, wins: 2, pinWins: 3 }), null);
assert.equal(normalizeOffSeasonMatch({ wrestler: 'Bad Entry', year: 2026, matches: 3, wins: 4 }), null);
const offseasonCsv = buildOffSeasonCsv([{ ...offseasonEntry, eventName: '=HYPERLINK("https://evil.example")' }]);
assert.match(offseasonCsv, /Competition Period/);
assert.match(offseasonCsv, /Off-Season/);
const girlsInSeasonCsv = buildOffSeasonCsv([girlsInSeasonFs]);
assert.match(girlsInSeasonCsv, /Girls In-Season Freestyle/);
assert.match(offseasonCsv, /Technical Fall Wins/);
assert.match(offseasonCsv, /"'=HYPERLINK/);

// Coach access fails closed without a server secret and compares valid secrets correctly.
const previousPin = process.env.COACH_PIN;
delete process.env.COACH_PIN;
assert.equal(coachPinIsConfigured(), false);
assert.equal(isValidCoachPin('1230412308'), false);
process.env.COACH_PIN = 'test-only-v41-coach-secret';
assert.equal(coachPinIsConfigured(), true);
assert.equal(isValidCoachPin('test-only-v41-coach-secret'), true);
assert.equal(isValidCoachPin('wrong-test-only-v41'), false);
if (previousPin === undefined) delete process.env.COACH_PIN;
else process.env.COACH_PIN = previousPin;

// Persistent rolling-window throttle rejects the request beyond its configured limit.
const limiterStore = new MemoryStore();
const req = () => new Request('https://example.test/api/vault', {
  headers: { 'x-nf-client-connection-ip': '198.51.100.42', 'user-agent': 'security-test' }
});
assert.equal((await checkRateLimit(limiterStore, req(), { scope: 'test', limit: 2, windowMs: 60_000 })).ok, true);
assert.equal((await checkRateLimit(limiterStore, req(), { scope: 'test', limit: 2, windowMs: 60_000 })).ok, true);
const limited = await checkRateLimit(limiterStore, req(), { scope: 'test', limit: 2, windowMs: 60_000 });
assert.equal(limited.ok, false);
assert.ok(limited.retryAfterSeconds > 0);

// Confirm the source package does not ship a coach fallback PIN or a duplicate giant archive.
const vaultSource = await fs.readFile(new URL('../netlify/functions/vault.mjs', import.meta.url), 'utf8');
const appSource = await fs.readFile(new URL('../assets/js/site-app.js', import.meta.url), 'utf8');
const offseasonSource = await fs.readFile(new URL('../assets/js/offseason-dashboard.js', import.meta.url), 'utf8');
assert.doesNotMatch(appSource, /const embeddedCareerHistory\s*=/);
const indexSource = await fs.readFile(new URL('../index.html', import.meta.url), 'utf8');
assert.match(vaultSource, /'log_offseason_matches', 'remove_offseason_match'/);
assert.match(vaultSource, /'import_match_csv'/, 'bulk match imports must be explicitly coach-protected');
assert.match(vaultSource, /'import_offseason_csv'/, 'year-round event imports must be explicitly coach-protected');
assert.match(vaultSource, /projectCoachOnlyVaultCollections\(state, coachAuthorized\)/);
assert.match(vaultSource, /'Cache-Control': 'no-store'/, 'coach vault responses must not be shared-cacheable');
const healthSource = await fs.readFile(new URL('../netlify/functions/health.mjs', import.meta.url), 'utf8');
assert.match(healthSource, /if \(coachAuthorized\)/, 'health finance metrics must be PIN-gated');
const backupSource = await fs.readFile(new URL('../netlify/functions/backup-cron.mjs', import.meta.url), 'utf8');
assert.doesNotMatch(backupSource, /fetch\(.*cnywrestling/i, 'weekly backup must not overwrite the richer CNY live-feed snapshot');
assert.match(backupSource, /readJson\(store, 'cny\/latest', null\)/);
const cnyFeedSource = await fs.readFile(new URL('../netlify/functions/cny-feed.mjs', import.meta.url), 'utf8');
assert.match(cnyFeedSource, /'cny\/latest'/, 'the four-hour refresh must update the canonical vault snapshot');
const serviceWorkerSource = await fs.readFile(new URL('../sw.js', import.meta.url), 'utf8');
assert.match(serviceWorkerSource, /CACHE_PREFIX/);
assert.match(serviceWorkerSource, /key\.startsWith\(CACHE_PREFIX\)/, 'activation must not delete unrelated origin caches');
assert.match(serviceWorkerSource, /fetch\(event\.request, \{ cache: 'no-cache' \}\)/, 'scripts and styles must revalidate after deploy before falling back to cached copies');
assert.match(serviceWorkerSource, /cache\.match\(event\.request\)/, 'lookups must stay within this app cache');
assert.doesNotMatch(indexSource, /assets\/js\/offseason-dashboard\.js/);
assert.doesNotMatch(indexSource, /id="os-data-status"/);
assert.doesNotMatch(indexSource, /id="os-event-results"/);
assert.match(offseasonSource, /function renderOffseasonDashboard\(/);
assert.match(offseasonSource, /division === 'Girls Co-Op' && style === 'Freestyle'/, 'girls in-season freestyle must stay a distinct competition period');


// Archive metadata, status file and actual retained profile data must agree.
const archive = JSON.parse(await fs.readFile(new URL('../data/wrestler-career-history.json', import.meta.url), 'utf8'));
const archiveProfiles = Object.values(archive.profiles || {});
const actualBoutRows = archiveProfiles.reduce((sum, profile) => sum + (profile.seasons || []).reduce((seasonSum, season) => seasonSum + (Array.isArray(season.bouts) ? season.bouts.length : 0), 0), 0);
assert.equal(archive.profileCount, archiveProfiles.length);
assert.equal(archive.cachedProfileCount, archiveProfiles.length);
assert.equal(archive.boutCount, actualBoutRows);
const readme = await fs.readFile(new URL('../README.txt', import.meta.url), 'utf8');
assert.doesNotMatch(readme, /cache is seeded but empty|v39 cache version|cache to v39/i);

console.log('Security, vault reliability, CSV, rate-limit, archive consistency and bundle regressions passed.');
