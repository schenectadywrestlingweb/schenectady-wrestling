import assert from 'node:assert/strict';
import {
  cleanDateText,
  extractDateText,
  parsePublishedTimestamp,
  formatPublishedDate,
  getArticleTimestamp,
  normalizeArticleDate
} from '../netlify/functions/_lib/news-date.mjs';

assert.equal(cleanDateText('<![CDATA[Sat, 12 Dec 2026 18:00:00 GMT]]>'), 'Sat, 12 Dec 2026 18:00:00 GMT');
assert.equal(extractDateText('<item><dc:date>2026-12-12T18:00:00Z</dc:date></item>'), '2026-12-12T18:00:00Z');
assert.equal(extractDateText('<item><title>No date</title></item>'), '');
assert.ok(parsePublishedTimestamp('Sat, 12 Dec 2026 18:00:00 GMT') > 0);
assert.equal(parsePublishedTimestamp('not a date'), 0);
assert.equal(parsePublishedTimestamp(''), 0);
assert.equal(getArticleTimestamp({ date: 'not a date' }), 0);
assert.equal(normalizeArticleDate({}).date, 'Date unavailable');
assert.equal(formatPublishedDate(0), 'Date unavailable');
assert.equal(getArticleTimestamp({ timestamp: 1797098400000 }), 1797098400000);
console.log('News date regression fixtures passed.');
