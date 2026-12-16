import assert from 'node:assert/strict';
import {
  COMPETITION_PERIODS,
  normalizeCompetitionPeriod,
  getCompetitionPeriod,
  getCompetitionPeriodLabel,
  isGirlsFreestyle,
  splitGirlsFreestyleRecords
} from '../netlify/functions/_lib/season-classification.mjs';

const girlsInSeason = {
  wrestler: 'Test Girl', division: 'Girls Co-Op', style: 'Freestyle', competitionPeriod: 'in-season',
  matches: 5, wins: 4, losses: 1, eventName: 'Girls Freestyle Duals'
};
const girlsOffSeason = {
  wrestler: 'Test Girl', division: 'Girls Co-Op', style: 'Freestyle', competitionPeriod: 'off-season',
  matches: 6, wins: 5, losses: 1, eventName: 'Summer Freestyle Nationals'
};
const legacyGirlsFreestyle = {
  wrestler: 'Legacy Athlete', division: 'Girls Co-Op', style: 'Freestyle',
  matches: 3, wins: 2, losses: 1
};
const boysFreestyle = {
  wrestler: 'Test Boy', division: 'Boys Varsity/JV', style: 'Freestyle', competitionPeriod: 'off-season',
  matches: 4, wins: 3, losses: 1
};

assert.equal(normalizeCompetitionPeriod(girlsInSeason), COMPETITION_PERIODS.IN_SEASON);
assert.equal(normalizeCompetitionPeriod(girlsOffSeason), COMPETITION_PERIODS.OFF_SEASON);
assert.equal(normalizeCompetitionPeriod(legacyGirlsFreestyle), COMPETITION_PERIODS.OFF_SEASON,
  'v4.2 rows without a competition period stay in the off-season bucket');
assert.equal(normalizeCompetitionPeriod({ ...girlsInSeason, division: 'Boys Varsity/JV' }), null,
  'in-season records are not allowed for boys freestyle');
assert.equal(normalizeCompetitionPeriod({ ...girlsInSeason, style: 'Folkstyle' }), null,
  'in-season category is only available for Girls Co-Op Freestyle');
assert.equal(normalizeCompetitionPeriod({ ...girlsInSeason, competitionPeriod: 'spring-season' }), null,
  'unknown competition periods are rejected');
assert.equal(getCompetitionPeriod(legacyGirlsFreestyle), COMPETITION_PERIODS.OFF_SEASON);
assert.equal(getCompetitionPeriodLabel(girlsInSeason), 'Girls In-Season Freestyle');
assert.equal(getCompetitionPeriodLabel(girlsOffSeason), 'Girls Off-Season Freestyle');
assert.equal(isGirlsFreestyle(girlsInSeason), true);

const split = splitGirlsFreestyleRecords([girlsInSeason, girlsOffSeason, legacyGirlsFreestyle, boysFreestyle]);
assert.deepEqual(split.inSeason.map((row) => row.eventName), ['Girls Freestyle Duals']);
assert.deepEqual(split.offSeason.map((row) => row.eventName), ['Summer Freestyle Nationals', undefined]);
assert.equal(split.inSeason.reduce((n, row) => n + row.wins, 0), 4);
assert.equal(split.offSeason.reduce((n, row) => n + row.wins, 0), 7);
assert.equal(split.inSeason.some((row) => row === boysFreestyle), false);

console.log('Competition-period classification regression fixtures passed.');
