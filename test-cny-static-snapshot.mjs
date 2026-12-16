import assert from 'node:assert/strict';
import { createCnyStaticSnapshot } from '../netlify/functions/_lib/cny-static-snapshot.mjs';

const now = Date.parse('2026-12-14T20:00:00.000Z');
const fixture = {
  ok: true,
  source: 'cny-public-pages',
  syncedAt: '2026-12-14T19:00:00.000Z',
  degraded: true, // one dual score can be partial while both team pages are good
  sources: { boys: { ok: true }, girls: { ok: true } },
  scheduleCoverage: { boysRoster: 2, girlsRoster: 2 },
  boys: { teamRecord: '3-1', roster: [{ name: 'Doe, John', grade: 11, weight: '132', record: '4-1', cnyUrl: 'https://www.cnywrestling.com/ii/wrestler.php?id=1' }], schedule: [{ date: '12/15', opponent: 'Albany', status: 'upcoming', boxScoreUrl: 'https://www.cnywrestling.com/ii/dualmeet.php?id=1' }] },
  girls: { teamRecord: '2-2', roster: [{ name: 'Smith, Jane', grade: 10, weight: '120', record: '2-2' }], schedule: [] },
  bouts: [{ wrestler: 'not copied into the static news snapshot' }]
};

const snapshot = createCnyStaticSnapshot(fixture, now);
assert.ok(snapshot);
assert.equal(snapshot.teamPagesComplete, true);
assert.equal(snapshot.dualResultsPartial, true);
assert.equal(snapshot.boys.roster[0].name, 'Doe, John');
assert.equal(snapshot.girls.roster[0].name, 'Smith, Jane');
assert.equal(snapshot.boys.schedule[0].opponent, 'Albany');
assert.equal('bouts' in snapshot, false, 'the static news roster snapshot must not duplicate the full match ledger');
assert.equal(createCnyStaticSnapshot({ ...fixture, syncedAt: '2026-12-01T00:00:00.000Z' }, now), null, 'stale snapshots must not be promoted');
assert.equal(createCnyStaticSnapshot({ ...fixture, source: 'cny-cache-fallback' }, now), null, 'cached fallback payloads must not replace a live roster snapshot');
assert.equal(createCnyStaticSnapshot({ ...fixture, sources: { boys: { ok: true }, girls: { ok: false } } }, now), null, 'both team pages must be successfully fetched');
assert.equal(createCnyStaticSnapshot({ ...fixture, boys: { roster: [] } }, now), null, 'empty rosters must not replace a valid snapshot');
console.log('CNY static roster snapshot fixtures passed.');
