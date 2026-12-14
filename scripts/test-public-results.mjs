import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const [snapshotText, rosterText, html, css, dashboard, sw] = await Promise.all([
  fs.readFile(new URL('../data/offseason-verified-results.json', import.meta.url), 'utf8'),
  fs.readFile(new URL('../data/wrestler-index.json', import.meta.url), 'utf8'),
  fs.readFile(new URL('../index.html', import.meta.url), 'utf8'),
  fs.readFile(new URL('../assets/css/patriots.css', import.meta.url), 'utf8'),
  fs.readFile(new URL('../assets/js/offseason-dashboard.js', import.meta.url), 'utf8'),
  fs.readFile(new URL('../sw.js', import.meta.url), 'utf8')
]);
const snapshot = JSON.parse(snapshotText);
const roster = JSON.parse(rosterText);
assert.equal(snapshot.ok, true);
assert.ok(Array.isArray(snapshot.events) && snapshot.events.length === 4);
assert.equal(snapshot.events.every((item) => item.division === 'Girls Co-Op' && item.style === 'Freestyle' && item.competitionPeriod === 'off-season'), true);
assert.equal(snapshot.events.every((item) => Number.isInteger(item.documentedWins) && item.documentedWins >= 0), true);
assert.equal(snapshot.events.every((item) => item.documentedWins === Number(item.falls || 0) + Number(item.techFalls || 0)), true);
assert.equal(snapshot.events.every((item) => /^https:\/\//.test(item.sourceUrl)), true);
assert.equal(new Set(snapshot.events.map((item) => item.id)).size, snapshot.events.length, 'snapshot event IDs must be unique');
assert.equal(snapshot.events.reduce((n, item) => n + item.documentedWins, 0), 6);
assert.equal(snapshot.events.reduce((n, item) => n + Number(item.falls || 0), 0), 4);
assert.equal(snapshot.events.reduce((n, item) => n + Number(item.techFalls || 0), 0), 2);
assert.equal(new Set(snapshot.events.map((item) => item.eventName)).size, 4);
assert.ok(snapshot.events.every((item) => /complete|not inferred|not established/i.test(item.recordCaveat)), 'every result must disclose partial coverage');
assert.doesNotMatch(snapshotText, /(?:overall|complete|season) (?:record )?6[-–]0|6[-–]0 (?:overall|complete|season) record/i, 'partial source outcomes must not be represented as an overall 6-0 record');
const rosterMatch = roster.wrestlers.find((person) => person.slug === 'amy-erikson');
assert.ok(rosterMatch, 'verified athlete must exist in the site roster');
assert.equal(rosterMatch.division, 'girls');

// Regression checks: restore the old flat navigation and avoid the prior dropdown clipping bug.
const nav = html.match(/<nav class="pw-primary-nav"[\s\S]*?<\/nav>/)?.[0] || '';
assert.ok(nav.includes("switchTab('offseason')"), 'Performance must be directly accessible from the main navigation');
assert.ok(nav.includes('Performance'));
assert.ok(!/<details[^>]*pw-nav-menu|pw-nav-menu/.test(html + css + dashboard), 'broken dropdown navigation must not return');
assert.ok(!html.includes('pw-hero-community'), 'old home hero layout must be retained');
assert.ok(/\.pw-primary-nav\s*\{[^}]*overflow-x:\s*auto/s.test(css), 'flat navigation must remain horizontally scrollable rather than clip items');

// Regression checks: source-backed public results remain separate from coach W-L records and in-season freestyle.
for (const id of ['os-public-stats', 'os-public-stat-wins', 'os-public-stat-falls', 'os-public-stat-tf', 'os-public-stat-events', 'os-girls-offseason-fs-detail']) {
  assert.ok(html.includes(`id="${id}"`), `missing public statistics UI hook ${id}`);
}
assert.ok(dashboard.includes("item.competitionPeriod === 'off-season'"));
assert.ok(dashboard.includes('item.documentedWins'));
assert.ok(dashboard.includes('not added to W–L'));
assert.ok(dashboard.includes('girls’ in-season freestyle'));
assert.ok(sw.includes('schenectady-wrestling-v58'));
assert.ok(sw.includes("'/data/offseason-verified-results.json'"));

console.log('Public off-season source data, counts, roster match, flat navigation and UI regression checks passed.');
