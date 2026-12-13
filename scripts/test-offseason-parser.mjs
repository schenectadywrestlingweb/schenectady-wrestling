import assert from 'node:assert/strict';
import { extractOffseasonPerformance } from '../netlify/functions/_lib/offseason-parser.mjs';

const fargo = extractOffseasonPerformance(
  'Leilani Baez went 5-0 in freestyle at 2026 Fargo and finished 1st place.',
  { source: 'FloWrestling', url: 'https://www.flowrestling.org/articles/sample' }
);
assert.deepEqual(fargo, { style: 'Freestyle', event: 'Fargo Nationals', record: '5-0', placement: '1ST place' });

const regional = extractOffseasonPerformance(
  'Jhorwan Legreaux finished 2nd overall in Greco-Roman at the Northeast Regional.',
  { source: 'New York USA Wrestling', url: 'https://www.ny-usaw.org/sample' }
);
assert.equal(regional.event, 'Northeast Regional');
assert.equal(regional.style, 'Greco-Roman');
assert.equal(regional.placement, '2ND place');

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

console.log('Off-season result parser fixtures passed.');
