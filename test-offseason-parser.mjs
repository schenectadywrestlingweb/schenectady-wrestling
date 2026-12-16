import assert from 'node:assert/strict';
import { extractOffseasonPerformance } from '../netlify/functions/_lib/offseason-parser.mjs';

const fargo = extractOffseasonPerformance(
  'Leilani Baez went 5-0 in freestyle at 2026 Fargo and finished 1st place at 132 lbs in 16U.',
  { source: 'FloWrestling', url: 'https://www.flowrestling.org/articles/sample', date: 'Jul 18, 2026' }
);
assert.deepEqual(fargo, {
  competitionPeriod: 'off-season',
  style: 'Freestyle', event: 'Fargo Nationals', record: '5-0', wins: 5, losses: 0,
  matches: 5, recordScope: 'event', placement: '1st place', achievementType: 'Placement',
  ageGroup: '16U', weightClass: '132 lbs', year: 2026
});


assert.equal(extractOffseasonPerformance(
  'Girls in-season freestyle report: athlete went 4-1 at the December girls freestyle series.',
  { source: 'FloWrestling', url: 'https://www.flowrestling.org/articles/girls-in-season-freestyle' }
), null, 'explicit girls in-season freestyle must never be filed in the off-season report feed');

const regional = extractOffseasonPerformance(
  'Jhorwan Legreaux finished 2nd overall in Greco-Roman at the Northeast Regional.',
  { source: 'New York USA Wrestling', url: 'https://www.ny-usaw.org/sample', date: 'May 22, 2026' }
);
assert.equal(regional.event, 'Northeast Regional');
assert.equal(regional.style, 'Greco-Roman');
assert.equal(regional.placement, '2nd place');
assert.equal(regional.year, 2026);

const seasonRecord = extractOffseasonPerformance(
  'Athlete posted a 14-3 overall freestyle record during the 2026 offseason.',
  { source: 'FloWrestling', url: 'https://www.flowrestling.org/articles/sample', date: 'Aug 12, 2026' }
);
assert.equal(seasonRecord.record, '14-3');
assert.equal(seasonRecord.recordScope, 'reported', 'season-to-date records must not be summed as separate event records');

const allAmerican = extractOffseasonPerformance(
  'Wrestler earned All-American honors at NHSCA Nationals in folkstyle.',
  { source: 'FloWrestling', url: 'https://www.flowrestling.org/articles/sample', date: 'Apr 1, 2026' }
);
assert.equal(allAmerican.event, 'NHSCA Nationals');
assert.equal(allAmerican.style, 'Folkstyle');
assert.equal(allAmerican.placement, 'All-American');

assert.equal(extractOffseasonPerformance(
  'Schenectady won a regular-season dual meet 46-23.',
  { source: 'New York USA Wrestling', url: 'https://www.ny-usaw.org/sample' }
), null, 'regular-season dual results must not be misclassified as off-season stats');

assert.equal(extractOffseasonPerformance(
  'Wrestler reached the 1st round at the Fargo event.',
  { source: 'FloWrestling', url: 'https://www.flowrestling.org/articles/sample' }
), null, 'round number alone is not a verified placement');

assert.equal(extractOffseasonPerformance(
  'Athlete finished 4-1 at Fargo freestyle.',
  { source: 'Unknown blog', url: 'https://example.com/post' }
), null, 'unknown sources must not populate athlete stats');

console.log('Off-season parser regression fixtures passed.');
