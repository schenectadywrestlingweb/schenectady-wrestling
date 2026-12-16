/**
 * Date handling shared by the static News Wire publisher and Netlify endpoint.
 * Never substitute the current time for a missing/invalid publication date.
 */

const DATE_TAGS = [
  /<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i,
  /<dc:date\b[^>]*>([\s\S]*?)<\/dc:date>/i,
  /<published\b[^>]*>([\s\S]*?)<\/published>/i,
  /<updated\b[^>]*>([\s\S]*?)<\/updated>/i,
  /<date\b[^>]*>([\s\S]*?)<\/date>/i
];

export function cleanDateText(value) {
  return String(value || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractDateText(xmlBlock) {
  const block = String(xmlBlock || '');
  for (const re of DATE_TAGS) {
    const match = block.match(re);
    if (match && cleanDateText(match[1])) return cleanDateText(match[1]);
  }
  return '';
}

export function parsePublishedTimestamp(value) {
  const raw = cleanDateText(value);
  if (!raw) return 0;

  // Some feeds publish Unix seconds or milliseconds rather than RFC-822 / ISO dates.
  if (/^\d{10}$/.test(raw)) return Number(raw) * 1000;
  if (/^\d{13}$/.test(raw)) return Number(raw);

  const parsed = Date.parse(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return 0;
  // Avoid accepting wildly future-dated feed corruption as the newest story.
  if (parsed > Date.now() + 36 * 60 * 60 * 1000) return 0;
  return parsed;
}

export function formatPublishedDate(timestamp) {
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || ts <= 0) return 'Date unavailable';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York'
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toISOString().slice(0, 10);
  }
}

export function getArticleTimestamp(item) {
  if (!item || typeof item !== 'object') return 0;
  const numeric = Number(item.timestamp);
  if (Number.isFinite(numeric) && numeric > 0) return numeric;
  const publishedAt = parsePublishedTimestamp(item.publishedAt);
  if (publishedAt) return publishedAt;
  return parsePublishedTimestamp(item.date);
}

export function normalizeArticleDate(item) {
  const timestamp = getArticleTimestamp(item);
  return {
    timestamp,
    publishedAt: timestamp ? new Date(timestamp).toISOString() : '',
    date: formatPublishedDate(timestamp)
  };
}
