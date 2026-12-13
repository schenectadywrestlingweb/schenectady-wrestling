import assert from 'node:assert/strict';
import { parseCareerMatches } from '../netlify/functions/_lib/career-parser.mjs';

const html = `
<h3>2024-25 Season</h3>
<table>
<tr><td>12/01/24</td><td>120</td><td>W by PIN</td><td>Schenectady</td><td>Alex Example</td><td>PIN</td><td>1:12</td><td>Dual Meet</td></tr>
<tr><td>12/04/24</td><td>120</td><td>L by DEC</td><td>Schenectady</td><td>Jordan Example</td><td>DEC</td><td>3-1</td><td>Invitational</td></tr>
<tr><td>12/04/24</td><td>120</td><td>L by DEC</td><td>Schenectady</td><td>Jordan Example</td><td>DEC</td><td>3-1</td><td>Invitational</td></tr>
</table>
<h3>2023-24 Season</h3>
<table>
<tr><td>01/10/24</td><td>113</td><td>W by TF</td><td>Schenectady</td><td>Casey Example</td><td>TF</td><td>18-2</td><td>Dual Meet</td></tr>
</table>`;

const seasons = parseCareerMatches(html);
assert.equal(seasons.length, 2);
assert.equal(seasons[0].seasonLabel, '2024-25 Season');
assert.equal(seasons[0].wins, 1);
assert.equal(seasons[0].losses, 1);
assert.equal(seasons[0].bouts.length, 2, 'duplicate bout rows should be removed');
assert.equal(seasons[1].wins, 1);
assert.equal(seasons[1].losses, 0);
console.log('Career history parser fixture passed.');
