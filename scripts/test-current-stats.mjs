import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const appPath = path.join(root, 'assets/js/site-app.js');
const app = fs.readFileSync(appPath, 'utf8');
const snapshotPath = path.join(root, 'data/active-roster-stats-2026-12-21.json');
const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

function rosterRows(startMarker, endMarker) {
  const start = app.indexOf(startMarker);
  assert.notEqual(start, -1, `Missing roster marker: ${startMarker}`);
  const end = app.indexOf(endMarker, start);
  assert.notEqual(end, -1, `Missing roster end marker: ${endMarker}`);
  const section = app.slice(start, end);
  return [...section.matchAll(/\{\s*name:\s*"([^"]+)"[^{}]*grade:\s*(\d+),\s*weight:\s*"([^"]+)"\s*,\s*record:\s*"([0-9]+-[0-9]+)"/g)]
    .map(m => ({ name: m[1], grade: Number(m[2]), weight: m[3], record: m[4] }));
}

const boys = rosterRows('let varsityRoster = [', '// Verified Individual External Profile Links');
const girls = rosterRows('let girlsRoster = [', '// 18 Real 2026-27 Girls Co-Op Schedule Events');
assert.equal(boys.length, 51, 'Boys active roster count should be 51');
assert.equal(girls.length, 33, 'Girls active roster count should be 33');

const findRecord = (rows, name) => rows.find(r => r.name === name);
assert.equal(findRecord(boys, 'Chattergoon, Kelvin')?.record, '11-4');
assert.equal(findRecord(boys, 'Clay, Cassius')?.record, '6-1');
assert.equal(findRecord(boys, 'Ward, Jamelle')?.record, '4-3');
assert.equal(findRecord(boys, 'Persaud, Steven')?.record, '2-1');
assert.equal(findRecord(boys, "Deere, Ja'son")?.record, '11-6');
assert.equal(findRecord(boys, 'Fittahey, Malek')?.record, '17-1');
assert.equal(findRecord(girls, 'Erikson, Amy')?.record, '14-1');
assert.equal(findRecord(girls, 'Brown, Davia')?.record, '13-2');
assert.equal(findRecord(girls, 'Pigeon, Annabella')?.record, '13-3');
assert.equal(findRecord(girls, 'Hanton, Jade')?.record, '11-3');
assert.equal(findRecord(girls, 'Chisholm, Mia')?.weight, '140');

function eventBoutCount(id) {
  return app.split(/\r?\n/).filter(line => line.includes(id) && /wrestler\s*:|[\"']wrestler[\"']\s*:/.test(line)).length;
}
assert.equal(eventBoutCount('boys-chickanis-1219'), 22, 'Thomas Chickanis should contain 22 bout rows');
assert.equal(eventBoutCount('jv-nisky-1219'), 14, 'Niskayuna JV should contain 14 verified bout rows');
assert.equal(eventBoutCount('girls-amsterdam-1220'), 65, 'Amsterdam girls should retain 65 bout rows');
assert.equal(eventBoutCount('girls-holiday-headlocks-1218'), 65, 'Holiday Headlocks should retain 65 bout rows');
assert.equal(eventBoutCount('jv-bspa-rr-1212'), 68, 'Ballston Spa JV should retain 68 bout rows');
assert.equal(eventBoutCount('girls-averillpark-1222'), 12, 'Averill Park girls dual should contain 12 verified bout rows');
assert.equal(eventBoutCount('girls-queensbury-jv-1228'), 55, 'Queensbury Girls JV should contain 55 verified bout rows');
assert.equal(eventBoutCount('jv-queensbury-1228'), 30, 'Queensbury Boys JV should contain 30 verified bout rows');
assert.equal(eventBoutCount('boys-bena-r'), 80, 'Coach Bena County Duals should contain 80 verified bout rows');
assert.equal(eventBoutCount('girls-northern-peaks-1230'), 81, 'Northern Peaks Holiday Tournament should contain 81 verified bout rows');

assert.equal(snapshot.verifiedOn, '2026-12-24');
assert.equal(snapshot.boysRoster.length, 51);
assert.equal(snapshot.girlsRoster.length, 33);
assert.equal(snapshot.eventStatistics.niskayunaJV.teamPlace, 4);
assert.equal(snapshot.eventStatistics.niskayunaJV.teamPoints, 145);
assert.equal(snapshot.eventStatistics.niskayunaJV.verifiedBoutRows, 14);
assert.equal(snapshot.eventStatistics.niskayunaJV.fallLeaders.find(x => x.name === 'Calvin Dillard')?.fastestFall, '0:12');
assert.equal(snapshot.eventStatistics.niskayunaJV.fallLeaders.find(x => x.name === 'Jonathan Horn')?.falls, 1);
assert.deepEqual(snapshot.teamRecords, {
  boysOverall: '6-2',
  boysSuburbanCouncil: '3-0',
  girlsDual: '2-1'
});
assert.match(app, /Current CNY roster W-L is the source of truth/);
assert.match(app, /loggedJvWins/);
assert.match(app, /LOG PIN/);
assert.match(app, /Pin counts are from bout rows currently logged on this site/);
assert.match(fs.readFileSync(path.join(root, 'README.txt'), 'utf8'), /Girls Co-Op.*period.*in-season.*off-season/is);
assert.doesNotMatch(app, /14922162|8223880-thomas-chickanis|2Oydn7VC6PcaQeDI/);
assert.match(html, /FIRST-EVER Coach Bena County Duals Title \(6–0, Upset NYS #20 Niskayuna 39–31; Letlough tops NYS #6\).*JV 6TH @ Queensbury \(149\.5 pts\)/);
assert.match(html, /1ST @ Northern Peaks Holiday Tourney \(250\.0 pts, 3 Champs: Erikson 14–1, A\. Pigeon 13–3, Hanton 11–3\)/);
assert.doesNotMatch(html, /8TH @ Thomas Chickanis \(78 pts|JV 3RD @ Niskayuna \(123\.5 pts/);
assert.match(html, /Malek Fittahey \(17–1\)/);
assert.match(serviceWorker, /CACHE_PREFIX}v112/);
assert.match(app, /snapshotDateLabel = hasStamp .* : 'date unavailable'/);
assert.match(app, /No verified source timestamp is available/);

console.log('Current stats integrity checks passed.');
console.log(`Boys roster: ${boys.length}; girls roster: ${girls.length}`);
console.log('Verified match rows: Thomas 22; Niskayuna JV 14; Amsterdam girls 65; Holiday Headlocks 65; Ballston Spa JV 68.');
console.log('Official roster W-L baseline, team records, event IDs, and girls freestyle separation: PASS');
