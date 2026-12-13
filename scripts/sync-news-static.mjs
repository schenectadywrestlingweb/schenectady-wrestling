/**
 * Schenectady Patriots Wrestling — 10-Hour GitHub Actions News Sync (0 Netlify Credits)
 * Strictly filters for:
 *   1. Active 2026-27 Boys (#0258) & Girls Co-Op (#0931) rosters + 12-month post-roster window ONLY
 *   2. Real wrestling news articles only (blocks basic FloWrestling/TrackWrestling/USA Bracketing profile links)
 *   3. Exact lowercase team classification ('boys' | 'girls') verified against roster membership
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CNY_FILE = path.resolve(__dirname, '../data/cny-latest.json');
const OUT_FILE = path.resolve(__dirname, '../data/news-latest.json');

const COLLEGE_NEWS_RE = /\b(ncaa|naia|njcaa|ncsa|collegiate|intercollegiate|college\s+wrestling|college\s+recruiting|university|redshirt|transfer\s+portal|big\s+ten|eiwa|ncsasports\.org)\b|\.edu\//i;
const WRESTLING_ONLY_RE = /\b(wrestling|wrestler|wrestlers|freestyle|greco[\s\-]?roman|folkstyle|grappler|grappling|ny[\s\-]?usaw|usa\s+wrestling|themat|matscouts|intermat|cnywrestling|fargo|nhsca|super\s*32|journeymen|dual\s+meet|tech\s+fall|pinned|mat\s+classic|nysphsaa|section\s*(ii|2))\b/i;
const BOYS_TEAM_RE = /\bschenectady\b[\s\S]{0,50}\b(wrestling|patriots)\b|\b(wrestling|patriots)\b[\s\S]{0,50}\bschenectady\b/i;
const GIRLS_TEAM_RE = /\b(niskayuna[\s\-–]+schenectady|schenectady[\s\-–]+niskayuna)\b/i;
const LOCAL_PRESS_RE = /(dailygazette\.com|timesunion\.com|news10\.com|wnyt\.com|cbs6albany\.com|themat\.com|grapplergold\.com|newyorkwrestlingnews|daily\s+gazette|times\s+union|news10|wnyt|cbs\s*6)/i;

// Reject basic FloWrestling / database profile pages (only real news articles allowed!)
const BASIC_PROFILE_URL_RE = /(flowrestling\.org\/(people|teams|athletes|events|results|brackets|rankings|collections|signup)|^https?:\/\/(www\.)?flowrestling\.org\/?$|trackwrestling\.com|usabracketing\.com|matboss\.com|intermatwrestle\.com\/rankings)/i;
const BASIC_PROFILE_TITLE_RE = /^([A-Za-z'\-\.\s]+\s*[-|–—]\s*(FloWrestling|TrackWrestling|USA Bracketing|MatScouts)|FloWrestling\s*[-|–—]|(Wrestler\s+Profile|Team\s+Roster|Brackets|Results)\b)/i;

const ACTIVE_BOYS_FALLBACK = ["Jayvion Baker", "Javion Briscoe", "Kazier Brown", "Raheem Brown", "Kelvin Chattergoon", "Kaimar Christmas", "Cassius Clay", "Mohammad Davi", "Syquel Dearaujo", "Ja'son Deere", "Calvin Dillard", "Dakota Downs", "Javier Drepaul", "Yazeed Eltayeb", "Joseph Epperson", "Malek Fittahey", "Jahnai Folds", "Daniel Gonzalez", "Randy Gonzalez", "Jonathan Horn", "Sean Jenkins", "Cheyshawn Jones", "Xzavion Jones", "Michael Kinne", "Ritesh Lalman", "Jhorwan Legreaux", "Bladge Letlough", "Michael Mercier", "Davi Mills", "Abdullah Monassar", "Joseph Moore", "Kevin Myers", "Sachin Omarao", "Josue Ortega", "Steven Persaud", "Modasir Rahman", "Vivek Ramkissoon", "Leandro Ramos", "Keyshawn Rowe", "Ahzamel Ruise", "Joshua Secharan", "Gamal Sharhan", "Ethan Sookraj", "Navier Sutherland", "Ahmari Tanner", "Aaron Thompson", "Immanuel Tolliver", "Eliezer Ventura", "Oliver Verret", "Jamelle Ward", "Darious White"];
const ACTIVE_GIRLS_FALLBACK = ["Leilani Baez", "Charlotte Blair", "Davia Brown", "Mia Chisholm", "Iliana Cross", "Emillie Cuevas", "Khloe Dalberiste", "Josmary Davila", "Hannah Eggert", "Amy Erikson", "Anaya Figueroa", "Alexa Guzewski", "Lydia Guzman", "Jade Hanton", "Akshara Kumar", "Eva Meshkov", "Anaiece Montimore", "Natalie Neil", "Blessie Ngoto Waldo", "Caitlin Oppong", "Bhavya Pandey", "Santika Patrick", "Aaliyah Pigeon", "Annabella Pigeon", "Alexcya Polk", "Cheamoni Rawlins", "Mandeep Riar", "Maddie Salvi", "Natalie Santiago", "Va'jahnay Sturdivant", "Karalyn Villalongo", "Aniyah West", "Ni'yelli Woods"];
const RECENT_12M_GIRLS = ["Ella Gregg"];
const RECENT_12M_BOYS = [];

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

function formatDisplay(name) {
  const raw = String(name || '').trim();
  if (!raw.includes(',')) return raw;
  const parts = raw.split(',');
  return (parts.slice(1).join(' ').trim() + ' ' + parts[0].trim()).trim();
}

function slugify(name) {
  return formatDisplay(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function escapeRegex(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isBasicFloOrProfileLink(title, source, url) {
  const u = String(url || '');
  const t = String(title || '').trim();
  const s = String(source || '').trim();
  if (BASIC_PROFILE_URL_RE.test(u)) return true;
  if (BASIC_PROFILE_TITLE_RE.test(t)) return true;
  // Block generic FloWrestling links unless they are an actual news article path
  if (/flowrestling/i.test(s) || /flowrestling\.org/i.test(u)) {
    if (!/flowrestling\.org\/articles\//i.test(u) && t.split(/\s+/).length < 6) return true;
  }
  return false;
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

async function fetchGoogleNewsRss(query, fallbackTeam) {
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
      const descM = block.match(/<description>([\s\S]*?)<\/description>/i);
      const linkM = block.match(/<link>([\s\S]*?)<\/link>/i);
      const pubM = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);
      const srcM = block.match(/<source[^>]*>([\s\S]*?)<\/source>/i);
      const rawTitle = decodeXml(titleM ? titleM[1] : '');
      const title = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim() || rawTitle;
      const desc = decodeXml(descM ? descM[1] : '');
      const link = decodeXml(linkM ? linkM[1] : '');
      const source = decodeXml(srcM ? srcM[1] : 'Wrestling News');
      const pubDate = pubM ? new Date(decodeXml(pubM[1])) : new Date();
      const ts = Number.isNaN(pubDate.getTime()) ? Date.now() : pubDate.getTime();
      if (!title || !link) continue;
      if (COLLEGE_NEWS_RE.test(title) || COLLEGE_NEWS_RE.test(link)) continue;
      if (isBasicFloOrProfileLink(title, source, link)) continue;
      if (!WRESTLING_ONLY_RE.test(title + ' ' + desc + ' ' + source)) continue;
      items.push({
        team: fallbackTeam,
        title,
        searchText: title + ' ' + desc,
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
  // Build strict active roster + 12-month post-roster matcher map
  const matcherMap = new Map();
  const addRoster = (list, team) => {
    for (const raw of list) {
      const name = formatDisplay(raw);
      const slug = slugify(name);
      if (!slug || name.split(/\s+/).length < 2) continue;
      matcherMap.set(slug, { name, slug, team, re: new RegExp('\\b' + escapeRegex(name) + '\\b', 'i') });
    }
  };

  addRoster(ACTIVE_BOYS_FALLBACK, 'boys');
  addRoster(RECENT_12M_BOYS, 'boys');
  addRoster(ACTIVE_GIRLS_FALLBACK, 'girls');
  addRoster(RECENT_12M_GIRLS, 'girls');

  try {
    const cny = JSON.parse(await fs.readFile(CNY_FILE, 'utf8'));
    if (Array.isArray(cny?.boys?.roster)) addRoster(cny.boys.roster.map((w) => w.name), 'boys');
    if (Array.isArray(cny?.girls?.roster)) addRoster(cny.girls.roster.map((w) => w.name), 'girls');
  } catch {
    // Use built-in active roster fallback
  }

  const matchers = Array.from(matcherMap.values());
  const boysMatchers = matchers.filter((m) => m.team === 'boys');
  const girlsMatchers = matchers.filter((m) => m.team === 'girls');

  const queries = [
    { q: '(site:dailygazette.com OR site:timesunion.com) ("Schenectady" OR "Schenectady Patriots") wrestling -NCAA -collegiate', team: 'boys' },
    { q: '(site:dailygazette.com OR site:timesunion.com) ("Niskayuna-Schenectady" OR ("Niskayuna" "Schenectady" girls)) wrestling -NCAA -collegiate', team: 'girls' },
    { q: '(site:flowrestling.org OR site:trackwrestling.com OR site:usabracketing.com OR site:themat.com OR site:newyorkwrestlingnews.com OR site:ny-usaw.org) ("Schenectady" OR "Niskayuna-Schenectady") wrestling when:1y -NCAA -collegiate', team: 'boys' },
    { q: '("Aaliyah Pigeon" OR "Amy Erikson" OR "Hannah Eggert" OR "Annabella Pigeon" OR "Charlotte Blair" OR "Jade Hanton" OR "Davia Brown" OR "Ella Gregg") wrestling -site:flowrestling.org/people -NCAA', team: 'girls' },
    { q: '("Bladge Letlough" OR "Ja\'son Deere" OR "Abdullah Monassar" OR "Malek Fittahey" OR "Yazeed Eltayeb" OR "Eliezer Ventura" OR "Kelvin Chattergoon") wrestling -site:flowrestling.org/people -NCAA', team: 'boys' }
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

      const matched = girlsMatchers.find((m) => m.re.test(it.searchText)) || boysMatchers.find((m) => m.re.test(it.searchText)) || null;
      const isTeamPress = !matched && LOCAL_PRESS_RE.test(it.source + ' ' + it.url) && (GIRLS_TEAM_RE.test(it.searchText) || BOYS_TEAM_RE.test(it.searchText));

      // STRICT: Must match an active/12-month-recent rostered wrestler OR an explicit Schenectady/Niskayuna-Schenectady team press story
      if (!matched && !isTeamPress) continue;

      const ach = matched ? detectAchievement(it.searchText) : null;
      if (matched && ach) {
        if (!achievementsByWrestler[matched.slug]) achievementsByWrestler[matched.slug] = [];
        if (!achievementsByWrestler[matched.slug].some((a) => a.label === ach.label && a.date === it.date)) {
          achievementsByWrestler[matched.slug].push({ label: ach.label, category: ach.category, date: it.date });
        }
      }

      const finalTeam = matched
        ? matched.team
        : (GIRLS_TEAM_RE.test(it.searchText) ? 'girls' : 'boys');

      verified.push({
        team: finalTeam,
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
    rosterOnly: true,
    postGradWindowMonths: 12,
    eligibleWrestlerCount: matchers.length,
    syncedAt: new Date().toISOString(),
    ttlSeconds: 36000,
    achievementsByWrestler,
    articles: verified.slice(0, 28)
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${payload.articles.length} verified roster-only news articles to data/news-latest.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
