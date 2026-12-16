import assert from 'node:assert/strict';
import { parseDualMeetBoxScore } from '../netlify/functions/_lib/cny-parser.mjs';

const html = `
  <h1>December 14, 2026</h1>
  <table>
    <tr><td>106</td><td>John Doe (Schenectady)</td><td>pin</td><td>Rival Wrestler (Ballston Spa) 1:23</td></tr>
    <tr><td>113</td><td>Another Wrestler (Ballston Spa)</td><td>dec</td><td>Sam Patriot (Schenectady) 4-2</td></tr>
  </table>`;
const parsed = parseDualMeetBoxScore(html, 'boys', 'https://www.cnywrestling.com/ii/dualmeet.php?id=1');
assert.ok(parsed);
assert.equal(parsed.date, '12/14/26');
assert.equal(parsed.bouts.length, 2);
assert.equal(parsed.bouts[0].wrestler, 'Doe, John');
assert.equal(parsed.bouts[0].result, 'W');
assert.equal(parsed.bouts[1].wrestler, 'Patriot, Sam');
assert.equal(parsed.bouts[1].result, 'L');

for (const [label, expected] of [
  ['April 5, 2026', '04/05/26'],
  ['October 31, 2026', '10/31/26'],
  ['May 9, 2026', '05/09/26']
]) {
  const fixture = parseDualMeetBoxScore(`<h1>${label}</h1><tr><td>106</td><td>John Doe (Schenectady)</td><td>pin</td><td>Rival Wrestler (Ballston Spa) 1:23</td></tr>`, 'boys');
  assert.equal(fixture.date, expected, `parse full month date ${label}`);
}
const badDate = parseDualMeetBoxScore('<h1>February 31, 2026</h1><tr><td>106</td><td>John Doe (Schenectady)</td><td>pin</td><td>Rival Wrestler (Ballston Spa) 1:23</td></tr>', 'boys');
assert.equal(badDate.date, '', 'invalid calendar dates must not be imported');
console.log('CNY dual box-score parser fixtures passed.');
