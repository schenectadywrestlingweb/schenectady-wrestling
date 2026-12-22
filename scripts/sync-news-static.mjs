import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_APP_PATH = path.join(ROOT, 'assets', 'js', 'site-app.js');
const NEWS_JSON_PATH = path.join(ROOT, 'data', 'news-latest.json');

const WRESTLING_KEYWORDS = /\b(wrestl|pin|pinned|falls?|tech(?:nical)? fall|major dec|weight class|dual meet|invitational|tourney|tournament|section\s*(?:2|ii)|suburban council|nysphsaa|grappler|flowrestling|cnywrestling|mat|103|110|118|126|132|138|145|152|160|170|190|215|285)\b/i;

function flipName(name) {
  const s = String(name || '').trim();
  if (s.includes(',')) {
    const [last, first] = s.split(',').map((p) => p.trim());
    return `${first} ${last}`.trim();
  }
  return s;
}

async function extractActiveRosters() {
  const js = await fs.readFile(SITE_APP_PATH, 'utf8');
  const parseBlock = (varName) => {
    const m = js.match(new RegExp(`let\\s+${varName}\\s*=\\s*\\[([\\s\\S]*?)\\];`));
    if (!m) return [];
    const items = [];
    const objRe = /\{[^{}]*name:\s*["']([^"']+)["'][^{}]*\}/g;
    let match;
    while ((match = objRe.exec(m[1])) !== null) {
      const full = flipName(match[1]);
      const recMatch = match[0].match(/record:\s*["'](\d+)\s*[-–]\s*(\d+)["']/);
      const wins = recMatch ? parseInt(recMatch[1], 10) : 0;
      const losses = recMatch ? parseInt(recMatch[2], 10) : 0;
      items.push({ name: full, bouts: wins + losses, wins });
    }
    return items;
  };
  return {
    boys: parseBlock('varsityRoster'),
    girls: parseBlock('girlsRoster')
  };
}

function decodeXml(s) {
  return String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function formatDateLabel(isoOrRfc) {
  const d = new Date(isoOrRfc);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
}

async function fetchGoogleNewsRss(query) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SchenectadyPatriotsNewsSync/4.6)' }
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [];
    const itemRe = /<item>([\s\S]*?)<\/item>/gi;
    let m;
    while ((m = itemRe.exec(xml)) !== null) {
      const block = m[1];
      const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
      const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
      const pubDate = decodeXml((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
      const source = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || 'Google News');
      if (!title || !link) continue;
      const ts = Date.parse(pubDate);
      if (!Number.isFinite(ts) || (Date.now() - ts) > 365 * 86400 * 1000) continue;
      const cleanTitle = title.replace(/\s+-\s+[^-]+$/, '').trim();
      items.push({
        title: cleanTitle,
        url: link,
        source,
        date: formatDateLabel(pubDate),
        ts
      });
    }
    return items;
  } catch (_) {
    return [];
  }
}

async function main() {
  const existing = JSON.parse(await fs.readFile(NEWS_JSON_PATH, 'utf8'));
  const rosters = await extractActiveRosters();

  const boysActive = rosters.boys.filter((w) => w.bouts > 0 || w.name).sort((a, b) => b.bouts - a.bouts);
  const girlsActive = rosters.girls.filter((w) => w.bouts > 0 || w.name).sort((a, b) => b.bouts - a.bouts);
  const allRosterNames = [
    ...boysActive.map((w) => ({ name: w.name, team: 'boys' })),
    ...girlsActive.map((w) => ({ name: w.name, team: 'girls' }))
  ];

  const queries = [
    '"Schenectady" wrestling Section 2 when:1y',
    '"Schenectady Patriots" wrestling when:1y',
    '"Niskayuna-Schenectady" wrestling when:1y',
    '"Schenectady" girls wrestling when:1y'
  ];

  // Add batched queries for active wrestlers with at least 1 match (6 names per query to keep RSS calls minimal)
  const activeWithMatches = allRosterNames.filter((r) => {
    const src = r.team === 'girls' ? girlsActive : boysActive;
    const found = src.find((x) => x.name === r.name);
    return found && found.bouts > 0;
  });
  for (let i = 0; i < activeWithMatches.length; i += 6) {
    const batch = activeWithMatches.slice(i, i + 6).map((w) => `"${w.name}"`).join(' OR ');
    queries.push(`(${batch}) wrestling when:1y`);
  }

  const fetched = [];
  for (const q of queries) {
    const items = await fetchGoogleNewsRss(q);
    fetched.push(...items);
  }

  const normalized = [];
  for (const item of fetched) {
    const hay = `${item.title} ${item.source}`;
    if (!WRESTLING_KEYWORDS.test(hay)) continue;

    let matchedWrestler = '';
    let team = 'all';
    for (const r of allRosterNames) {
      if (hay.toLowerCase().includes(r.name.toLowerCase())) {
        matchedWrestler = r.name;
        team = r.team;
        break;
      }
    }
    if (!matchedWrestler) {
      if (/niskayuna[-\s]?schenectady|girls/i.test(hay)) team = 'girls';
      else if (/schenectady/i.test(hay)) team = 'boys';
      else continue; // Must match either an active wrestler or Schenectady / Niskayuna-Schenectady team
    }

    normalized.push({
      team,
      matchedWrestler,
      title: item.title,
      source: item.source,
      date: item.date,
      url: item.url
    });
  }

  // Merge with existing verified articles (preserve curated/existing items, add newly discovered ones)
  const existingArticles = Array.isArray(existing.articles) ? existing.articles : [];
  const seenKey = new Set();
  const merged = [];

  for (const a of [...existingArticles, ...normalized]) {
    if (!a || !a.title) continue;
    const key = String(a.url || a.title).toLowerCase().replace(/\/+$/, '');
    const titleKey = String(a.title).toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 60);
    if (seenKey.has(key) || seenKey.has(titleKey)) continue;
    seenKey.add(key);
    seenKey.add(titleKey);
    merged.push(a);
  }

  // Sort newest first by date
  merged.sort((a, b) => (Date.parse(b.date || '') || 0) - (Date.parse(a.date || '') || 0));
  const finalArticles = merged.slice(0, 40);

  // Only rewrite file if articles actually changed (avoids unnecessary Netlify deploys!)
  const prevFingerprint = JSON.stringify(existingArticles.map((a) => `${a.title}|${a.url}`));
  const nextFingerprint = JSON.stringify(finalArticles.map((a) => `${a.title}|${a.url}`));

  if (prevFingerprint === nextFingerprint) {
    console.log(`No new wrestling news articles found (${finalArticles.length} retained). Skipping write to save Netlify deploy credits.`);
    return;
  }

  const out = {
    ...existing,
    ok: true,
    source: 'github-actions-24h-news-sync',
    wrestlingOnly: true,
    syncedAt: new Date().toISOString(),
    ttlSeconds: 86400,
    articles: finalArticles
  };

  await fs.writeFile(NEWS_JSON_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(`Updated data/news-latest.json with ${finalArticles.length} verified articles (${finalArticles.length - existingArticles.length} new).`);
}

main().catch((err) => {
  console.error('News sync failed:', err);
  process.exit(1);
});
