/**
 * Schenectady Patriots Wrestling — 10-Hour GitHub Actions News Sync (0 Netlify Credits)
 * Pulls wrestling-only news for:
 *   1. Schenectady Patriots Boys Varsity Wrestling
 *   2. Niskayuna–Schenectady Girls Wrestling Co-Op
 *   3. Active Boys & Girls Roster Wrestlers (regional/state/national & off-season honors)
 * Writes data/news-latest.json served from Netlify's free static CDN.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CNY_FILE = path.resolve(__dirname, '../data/cny-latest.json');
const OUT_FILE = path.resolve(__dirname, '../data/news-latest.json');

const COLLEGE_NEWS_RE = /\b(ncaa|naia|njcaa|ncsa|collegiate|intercollegiate|college\s+wrestling|college\s+recruiting|university|redshirt|transfer\s+portal|big\s+ten|eiwa|ncsasports\.org)\b|\.edu\//i;
const WRESTLING_ONLY_RE = /\b(wrestling|wrestler|wrestlers|freestyle|greco[\s\-]?roman|folkstyle|grappler|grappling|flowrestling|trackwrestling|usabracketing|ny[\s\-]?usaw|usa\s+wrestling|themat|matscouts|intermat|cnywrestling|fargo|nhsca|super\s*32|journeymen|dual\s+meet|tech\s+fall|pinned|mat\s+classic|nysphsaa|section\s*(ii|2))\b/i;

const KEY_WRESTLERS = [
  { name: 'Aaliyah Pigeon', slug: 'aaliyah-pigeon', team: 'Girls' },
  { name: 'Annabella Pigeon', slug: 'annabella-pigeon', team: 'Girls' },
  { name: 'Amy Erikson', slug: 'amy-erikson', team: 'Girls' },
  { name: 'Hannah Eggert', slug: 'hannah-eggert', team: 'Girls' },
  { name: 'Charlotte Blair', slug: 'charlotte-blair', team: 'Girls' },
  { name: 'Davia Brown', slug: 'davia-brown', team: 'Girls' },
  { name: 'Jade Hanton', slug: 'jade-hanton', team: 'Girls' },
  { name: 'Mandeep Riar', slug: 'mandeep-riar', team: 'Girls' },
  { name: 'Bladge Letlough', slug: 'bladge-letlough', team: 'Boys' },
  { name: "Ja'son Deere", slug: 'ja-son-deere', team: 'Boys' },
  { name: 'Yazeed Eltayeb', slug: 'yazeed-eltayeb', team: 'Boys' },
  { name: 'Eliezer Ventura', slug: 'eliezer-ventura', team: 'Boys' },
  { name: 'Javion Briscoe', slug: 'javion-briscoe', team: 'Boys' },
  { name: 'Malek Fittahey', slug: 'malek-fittahey', team: 'Boys' },
  { name: 'Abdullah Monassar', slug: 'abdullah-monassar', team: 'Boys' }
];

function decodeXml(str) {
  return String(str || '')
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

function slugify(name) {
  const raw = String(name || '').trim();
  const display = raw.includes(',')
    ? raw.split(',').slice(1).join(' ').trim() + ' ' + raw.split(',')[0].trim()
    : raw;
  return display.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function formatDisplay(name) {
  const raw = String(name || '').trim();
  if (!raw.includes(',')) return raw;
  const parts = raw.split(',');
  return (parts.slice(1).join(' ').trim() + ' ' + parts[0].trim()).trim();
}

function detectAchievement(text) {
  const t = String(text || '');
  if (/national\s+champ|fargo\s+champ|all-?american/i.test(t)) return { label: 'National Wrestling Honor', category: 'National Place' };
  if (/northeast\s+regional\s+champ|regional\s+champ/i.test(t)) return { label: 'Regional Champion', category: 'Regional Title' };
  if (/state\s+champ|nysphsaa\s+champ|ny-?usaw\s+state\s+champ/i.test(t)) return { label: 'State Champion', category: 'State Title' };
  if (/state\s+(medalist|placer|runner-up|finalist|dream\s+team)/i.test(t)) return { label: 'State Honor / Placer', category: 'State Place' };
  if (/section\s*(ii|2)\s+champ|sectional\s+champ/i.test(t)) return { label: 'Section II Champion', category: 'Sectional Place' };
  return null;
}

async function fetchGoogleNewsRss(query, defaultTeam) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SchenectadyWrestlingBot/1.0)' },
      signal: controller.signal
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [];
    const itemRe = /<item>([\s\S]*?)<\/item>/gi;
    let m;
    while ((m = itemRe.exec(xml)) !== null) {
      const block = m[1];
      const titleM = block.match(/<title>([\s\S]*?)<\/title>/i);
      const linkM = block.match(/<link>([\s\S]*?)<\/link>/i);
      const pubM = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);
      const srcM = block.match(/<source[^>]*>([\s\S]*?)<\/source>/i);
      const title = decodeXml(titleM ? titleM[1] : '');
      const link = decodeXml(linkM ? linkM[1] : '');
      const source = decodeXml(srcM ? srcM[1] : 'Google News');
      const pubDate = pubM ? new Date(decodeXml(pubM[1])) : new Date();
      const ts = Number.isNaN(pubDate.getTime()) ? Date.now() : pubDate.getTime();
      if (!title || !link) continue;
      if (COLLEGE_NEWS_RE.test(title) || COLLEGE_NEWS_RE.test(link)) continue;
      if (!WRESTLING_ONLY_RE.test(title) && !WRESTLING_ONLY_RE.test(source)) continue;
      items.push({
        team: defaultTeam,
        title,
        source,
        date: pubDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        timestamp: ts,
        url: link
      });
    }
    return items;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  // Build active wrestler matchers from data/cny-latest.json + KEY_WRESTLERS
  const matcherMap = new Map();
  for (const w of KEY_WRESTLERS) matcherMap.set(w.slug, w);
  try {
    const cny = JSON.parse(await fs.readFile(CNY_FILE, 'utf8'));
    for (const w of (cny?.boys?.roster || [])) {
      const name = formatDisplay(w.name);
      const slug = slugify(name);
      if (slug && !matcherMap.has(slug)) matcherMap.set(slug, { name, slug, team: 'Boys' });
    }
    for (const w of (cny?.girls?.roster || [])) {
      const name = formatDisplay(w.name);
      const slug = slugify(name);
      if (slug && !matcherMap.has(slug)) matcherMap.set(slug, { name, slug, team: 'Girls' });
    }
  } catch {
    // Use KEY_WRESTLERS fallback
  }
  const matchers = Array.from(matcherMap.values());

  const queries = [
    { q: '"Schenectady" wrestling (Patriots OR "Section II" OR "Daily Gazette" OR "Times Union")', team: 'Boys' },
    { q: '"Niskayuna" "Schenectady" girls wrestling', team: 'Girls' },
    { q: '"Schenectady" girls wrestling ("Section II" OR NYSPHSAA OR "Daily Gazette" OR "Times Union")', team: 'Girls' },
    { q: '"Aaliyah Pigeon" OR "Amy Erikson" OR "Hannah Eggert" OR "Bladge Letlough" wrestling', team: 'Program' },
    { q: `"Ja'son Deere" OR "Jason Deere" OR "Yazeed Eltayeb" OR "Annabella Pigeon" OR "Charlotte Blair" wrestling`, team: 'Program' },
    { q: '"Schenectady" wrestling (freestyle OR greco OR "NY-USAW" OR "Northeast Regional" OR Fargo OR Journeymen)', team: 'Program' }
  ];

  const batches = await Promise.all(queries.map((x) => fetchGoogleNewsRss(x.q, x.team)));
  const seenUrl = new Set();
  const seenTitle = new Set();
  const verified = [];
  const achievementsByWrestler = {};

  for (const list of batches) {
    for (const it of list) {
      const titleKey = it.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (seenUrl.has(it.url) || seenTitle.has(titleKey)) continue;
      seenUrl.add(it.url);
      seenTitle.add(titleKey);

      const lower = it.title.toLowerCase();
      const matched = matchers.find((m) => lower.includes(m.name.toLowerCase()));
      const ach = detectAchievement(it.title);
      if (matched && ach) {
        if (!achievementsByWrestler[matched.slug]) achievementsByWrestler[matched.slug] = [];
        if (!achievementsByWrestler[matched.slug].some((a) => a.label === ach.label && a.date === it.date)) {
          achievementsByWrestler[matched.slug].push({ label: ach.label, category: ach.category, date: it.date });
        }
      }

      const inferredTeam = matched
        ? matched.team
        : (/girls|women|niskayuna-schenectady/i.test(it.title) ? 'Girls' : it.team);

      verified.push({
        team: inferredTeam,
        matchedWrestler: matched ? matched.name : '',
        achievement: ach,
        title: it.title,
        source: it.source,
        date: it.date,
        timestamp: it.timestamp,
        url: it.url
      });
    }
  }

  verified.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  const payload = {
    ok: true,
    source: 'github-actions-10h-news',
    wrestlingOnly: true,
    eligibleWrestlerCount: matchers.length,
    syncedAt: new Date().toISOString(),
    ttlSeconds: 36000,
    achievementsByWrestler,
    articles: verified.slice(0, 30)
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${payload.articles.length} wrestling news articles to data/news-latest.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
