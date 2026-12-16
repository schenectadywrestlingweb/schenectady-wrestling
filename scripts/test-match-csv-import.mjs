import assert from 'node:assert/strict';
import { parseMatchCsv, mergeImportedMatches } from '../netlify/functions/_lib/match-csv-import.mjs';

const csv = [
  'date,division,wrestler,opponent,result,weight,method,score,event,sourceUrl',
  '2026-12-12,boys varsity,"Letlough, Bladge",John Smith,W,144,PIN,1:22,Wrangle on the Plains,https://example.org/results',
  '12/12/2026,boys JV,Jamelle Ward,Connor Viddivo,L,150B,DEC,8-4,BH-BL JV Tournament,https://example.org/jv'
].join('\n');
const parsed = parseMatchCsv(csv);
assert.equal(parsed.matches.length, 2);
assert.equal(parsed.matches[0].wrestler, 'Letlough, Bladge');
assert.equal(parsed.matches[0].date, '12/12/26');
assert.equal(parsed.matches[0].division, 'varsity');
assert.equal(parsed.matches[0].method, 'PIN');
assert.equal(parsed.matches[1].division, 'jv');
assert.equal(parsed.matches[1].result, 'L');

const invalid = parseMatchCsv('date,division,wrestler,opponent,result,weight\n12/12,boys,A,B,Win,144');
assert.equal(invalid.matches.length, 0);
assert.ok(invalid.rejected.length > 0);
const invalidCalendarDate = parseMatchCsv('date,division,wrestler,opponent,result,weight\n02/31/2026,boys,A,B,Win,144');
assert.equal(invalidCalendarDate.matches.length, 0);
const invalidIsoDate = parseMatchCsv('date,division,wrestler,opponent,result,weight\n2026-02-31,boys,A,B,Win,144');
assert.equal(invalidIsoDate.matches.length, 0);
const freestyle = parseMatchCsv('date,division,wrestler,opponent,result,weight,style,event\n12/12/2026,girls,A,B,Win,144,Freestyle,December Girls Freestyle');
assert.equal(freestyle.matches.length, 0);
assert.match(freestyle.rejected[0].reason, /Girls In-Season and Off-Season Freestyle/);

const merged = mergeImportedMatches(parsed.matches, parsed.matches);
assert.equal(merged.matches.length, 2);
assert.equal(merged.duplicates, 2);

// Re-importing a corrected result for the same bout replaces the stale row instead
// of retaining both outcomes as separate wrestler stats.
const originalBout = { ...parsed.matches[0], result: 'L', score: '6-2' };
const correctedBout = { ...parsed.matches[0], result: 'W', score: '8-4' };
const correctedMerge = mergeImportedMatches([originalBout], [correctedBout]);
assert.equal(correctedMerge.matches.length, 1);
assert.equal(correctedMerge.matches[0].result, 'W');
assert.equal(correctedMerge.matches[0].score, '8-4');

const tabs = 'date\tdivision\twrestler\topponent\tresult\tweight\n2026-12-13\tgirls\tExample Girl\tOpponent\tW\t126';
assert.equal(parseMatchCsv(tabs).matches.length, 1);
console.log('Match CSV import regression fixtures passed.');
