import assert from 'node:assert/strict';
import { parseOffseasonCsv, mergeOffseasonEntries } from '../netlify/functions/_lib/offseason-csv-import.mjs';

const boys = parseOffseasonCsv([
  'wrestler,division,year,style,event,ageGroup,matches,wins,losses,provider,eventDate,weightClass,placement,eventUrl',
  'Example Boy,boys varsity,2026,Freestyle,NY-USA Freestyle State,High School,5,4,1,NY-USAW,2026-07-12,132,3rd place,https://example.org/results'
].join('\n'));
assert.equal(boys.entries.length, 1);
assert.equal(boys.entries[0].division, 'Boys Varsity/JV');
assert.equal(boys.entries[0].competitionPeriod, 'off-season');
assert.equal(boys.entries[0].losses, 1);

const girlsInSeason = parseOffseasonCsv([
  'wrestler,division,year,style,event,ageGroup,matches,wins,losses,period,provider,eventDate,placement',
  'Example Girl,Girls Co-Op,2026,Freestyle,December Girls Freestyle Duals,High School,3,2,1,in-season,NY-USAW,2026-12-12,2nd place'
].join('\n'));
assert.equal(girlsInSeason.entries.length, 1);
assert.equal(girlsInSeason.entries[0].competitionPeriod, 'in-season');

const girlsOffSeason = parseOffseasonCsv([
  'wrestler,division,year,style,event,matches,wins,period',
  'Example Girl,Girls Co-Op,2026,Freestyle,NY-USAW Summer Freestyle,5,4,off-season'
].join('\n'));
assert.equal(girlsOffSeason.entries.length, 1);
assert.equal(girlsOffSeason.entries[0].competitionPeriod, 'off-season');

const missingGirlsPeriod = parseOffseasonCsv([
  'wrestler,division,year,style,event,matches,wins',
  'Example Girl,Girls Co-Op,2026,Freestyle,Winter Girls Freestyle,3,2'
].join('\n'));
assert.equal(missingGirlsPeriod.entries.length, 0);
assert.match(missingGirlsPeriod.rejected[0].reason, /period is required/);

const wrongDivisionPeriod = parseOffseasonCsv([
  'wrestler,division,year,style,event,matches,wins,period',
  'Example Boy,boys,2026,Freestyle,Regional Freestyle,3,2,in-season'
].join('\n'));
assert.equal(wrongDivisionPeriod.entries.length, 0);
assert.match(wrongDivisionPeriod.rejected[0].reason, /only Girls Co-Op Freestyle/);

const invalidDate = parseOffseasonCsv([
  'wrestler,division,style,event,matches,wins,eventDate',
  'Example Boy,boys,Freestyle,NY-USA Freestyle State,5,4,2026-02-31'
].join('\n'));
assert.equal(invalidDate.entries.length, 0);
assert.match(invalidDate.rejected[0].reason, /event date is invalid/);

const invalidTotals = parseOffseasonCsv([
  'wrestler,division,year,style,event,matches,wins,pinWins,techFallWins',
  'Example Boy,boys,2026,Freestyle,State Freestyle,4,3,2,2'
].join('\n'));
assert.equal(invalidTotals.entries.length, 0);
assert.match(invalidTotals.rejected[0].reason, /cannot exceed total wins/);

const byRecord = parseOffseasonCsv([
  'wrestler,division,style,event,record,eventDate',
  'Example Boy,boys,Greco-Roman,Northeast Regional,4-1,2026-05-10'
].join('\n'));
assert.equal(byRecord.entries.length, 1);
assert.equal(byRecord.entries[0].year, '2026');
assert.equal(byRecord.entries[0].matches, 5);
assert.equal(byRecord.entries[0].wins, 4);

const repeated = parseOffseasonCsv([
  'wrestler,division,year,style,event,matches,wins',
  'Example Boy,boys,2026,Freestyle,NY-USA Freestyle State,5,4'
].join('\n'));
assert.equal(repeated.entries[0].id, boys.entries[0].id, 'the same event identity must produce a stable update key');
const merged = mergeOffseasonEntries([], [...repeated.entries, ...repeated.entries]);
assert.equal(merged.entries.length, 1);
assert.equal(merged.duplicates, 1);

const tabs = 'wrestler\tdivision\tyear\tstyle\tevent\tmatches\twins\nExample Club\tYouth / Club\t2026\tFolkstyle\tSummer Classic\t4\t3';
assert.equal(parseOffseasonCsv(tabs).entries.length, 1);

console.log('Year-round event CSV import regression fixtures passed.');
