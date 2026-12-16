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
import { extractOffseasonPerformance } from '../netlify/functions/_lib/offseason-parser.mjs';
import { extractDateText, parsePublishedTimestamp, formatPublishedDate, getArticleTimestamp } from '../netlify/functions/_lib/news-date.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CNY_FILE = path.resolve(__dirname, '../data/cny-latest.json');
const OUT_FILE = path.resolve(__dirname, '../data/news-latest.json');

const COLLEGE_NEWS_RE = /\b(ncaa|naia|njcaa|ncsa|collegiate|intercollegiate|college\s+wrestling|college\s+recruiting|university|redshirt|transfer\s+portal|big\s+ten|eiwa|ncsasports\.org)\b|\.edu\//i;
const WRESTLING_ONLY_RE = /\b(wrestling|wrestler|wrestlers|freestyle|greco[\s\-]?roman|folkstyle|grappler|grappling|ny[\s\-]?usaw|usa\s+wrestling|themat|matscouts|intermat|cnywrestling|fargo|nhsca|super\s*32|journeymen|dual\s+meet|tech\s+fall|pinned|mat\s+classic|nysphsaa|section\s*(ii|2))\b/i;
const BOYS_TEAM_RE = /\bschenectady\b[\s\S]{0,50}\b(wrestling|patriots)\b|\b(wrestling|patriots)\b[\s\S]{0,50}\bschenectady\b/i;
const GIRLS_TEAM_RE = /\b(niskayuna[\s\-–]+schenectady|schenectady[\s\-–]+niskayuna)\b/i;
const TEAM_NEWS_SOURCE_RE = /(dailygazette\.com|timesunion\.com|news10\.com|wnyt\.com|cbs6albany\.com|ny-usaw\.org|new york usa wrestling|usawrestling\.org|usa wrestling|themat\.com|themat|cnywrestling\.com|cny wrestling|flowrestling\.com|flowrestling|trackwrestling\.com|trackwrestling|usabracketing\.com|usa bracketing|grapplergold\.com|grappler gold|newyorkwrestlingnews|daily\s+gazette|times\s+union|news10|wnyt|cbs\s*6)/i;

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
  if (BASIC_PROFILE_TITLE_RE.test(t)) return true;
  const publicEventPath = /\/(?:events?|event-hub|live|results?|brackets?|tournaments?|articles?)\b/i.test(u) || /[?&](?:event|eventid|tournament|tournamentid|bracketid)=/i.test(u);
  if (/flowrestling\.org/i.test(u) || /flowrestling/i.test(s)) {
    if (!/flowrestling\.org\/articles\//i.test(u) && !publicEventPath && t.split(/\s+/).length < 6) return true;
  }
  if (/trackwrestling\.com|usabracketing\.com/i.test(u)) {
    // Only keep deep, public event/result pages; discard generic home, team directory and profile pages.
    if (!publicEventPath) return true;
  }
  if (/matboss\.com/i.test(u) && !publicEventPath) return true;
  if (/intermatwrestle\.com\/rankings/i.test(u)) return true;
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
      const publishedText = extractDateText(block);
      const srcM = block.match(/<source[^>]*>([\s\S]*?)<\/source>/i);
      const rawTitle = decodeXml(titleM ? titleM[1] : '');
      const title = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim() || rawTitle;
      const desc = decodeXml(descM ? descM[1] : '');
      const link = decodeXml(linkM ? linkM[1] : '');
      const source = decodeXml(srcM ? srcM[1] : 'Wrestling News');
      const ts = parsePublishedTimestamp(publishedText);
      if (!title || !link) continue;
      if (COLLEGE_NEWS_RE.test(title) || COLLEGE_NEWS_RE.test(link)) continue;
      if (isBasicFloOrProfileLink(title, source, link)) continue;
      if (!WRESTLING_ONLY_RE.test(title + ' ' + desc + ' ' + source)) continue;
      items.push({
        team: fallbackTeam,
        title,
        searchText: title + ' ' + desc,
        source,
        date: formatPublishedDate(ts),
        timestamp: ts,
        publishedAt: ts ? new Date(ts).toISOString() : '',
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
  // Preserve good history and recent stories when a source is temporarily unavailable.
  let previous = {};
  try { previous = JSON.parse(await fs.readFile(OUT_FILE, 'utf8')); } catch { previous = {}; }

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
    const snapshotTs = Date.parse(cny?.syncedAt || '');
    const snapshotAgeMs = Date.now() - snapshotTs;
    const snapshotIsCurrent = cny?.teamPagesComplete === true &&
      Number.isFinite(snapshotTs) && snapshotAgeMs >= -5 * 60 * 1000 &&
      snapshotAgeMs <= 30 * 24 * 60 * 60 * 1000;
    if (snapshotIsCurrent && Array.isArray(cny?.boys?.roster)) addRoster(cny.boys.roster.map((w) => w.name), 'boys');
    if (snapshotIsCurrent && Array.isArray(cny?.girls?.roster)) addRoster(cny.girls.roster.map((w) => w.name), 'girls');
    if (!snapshotIsCurrent) console.warn('CNY roster snapshot is missing, stale, or incomplete; using the built-in active roster fallback for news matching.');
  } catch {
    // Use built-in active roster fallback only when a verified current snapshot is unavailable.
  }

  const matchers = Array.from(matcherMap.values());
  const boysMatchers = matchers.filter((m) => m.team === 'boys');
  const girlsMatchers = matchers.filter((m) => m.team === 'girls');

  const queries = [
    { q: '(site:dailygazette.com OR site:timesunion.com) ("Schenectady" OR "Schenectady Patriots") wrestling -NCAA -collegiate', team: 'boys' },
    { q: '(site:dailygazette.com OR site:timesunion.com) ("Niskayuna-Schenectady" OR ("Niskayuna" "Schenectady" girls)) wrestling -NCAA -collegiate', team: 'girls' },
    { q: '(site:flowrestling.org OR site:trackwrestling.com OR site:usabracketing.com OR site:ny-usaw.org OR site:usawrestling.org OR site:themat.com OR site:cnywrestling.com OR site:grapplergold.com OR site:newyorkwrestlingnews.com) ("Schenectady" OR "Niskayuna-Schenectady") (wrestling OR freestyle OR Fargo OR "Greco-Roman") -NCAA -collegiate', team: 'boys' }
  ];

  // Search by every current/recent athlete, not just a handful of preselected names.
  // Batches are intentionally small so uncommon names remain discoverable by news search.
  const nameBatches = [];
  for (let i = 0; i < matchers.length; i += 10) nameBatches.push(matchers.slice(i, i + 10));
  const eventTerms = '(wrestling OR freestyle OR folkstyle OR "Greco-Roman" OR Fargo OR "USA Wrestling" OR NY-USAW OR "Northeast Regional" OR NHSCA OR "Super 32" OR Journeymen OR "National Duals" OR "US Open" OR "World Team Trials" OR "Empire Nationals" OR "Freak Show" OR "Tulsa Nationals" OR MAWA OR "East Coast Classic")';
  const sourceTerms = '(site:flowrestling.org OR site:trackwrestling.com OR site:usabracketing.com OR site:ny-usaw.org OR site:usawrestling.org OR site:themat.com OR site:cnywrestling.com OR site:grapplergold.com OR site:newyorkwrestlingnews.com OR site:matscouts.com OR site:intermatwrestle.com)';
  for (const batch of nameBatches) {
    const namesOr = '(' + batch.map((m) => '"' + m.name.replace(/"/g, '') + '"').join(' OR ') + ')';
    queries.push({ q: namesOr + ' ' + eventTerms + ' ' + sourceTerms + ' -NCAA -collegiate -college', team: batch[0]?.team || 'boys' });
  }

  const batches = await Promise.all(queries.map((x) => fetchGoogleNewsRss(x.q, x.team)));
  const seenUrl = new Set();
  const seenTitle = new Set();
  const verified = [];
  const achievementsByWrestler = {};
  const offseasonByWrestler = {};

  for (const list of batches) {
    for (const it of list) {
      const titleKey = it.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (seenUrl.has(it.url) || seenTitle.has(titleKey)) continue;
      seenUrl.add(it.url);
      seenTitle.add(titleKey);

      const matched = girlsMatchers.find((m) => m.re.test(it.searchText)) || boysMatchers.find((m) => m.re.test(it.searchText)) || null;
      const isTeamPress = !matched && TEAM_NEWS_SOURCE_RE.test(it.source + ' ' + it.url) && (GIRLS_TEAM_RE.test(it.searchText) || BOYS_TEAM_RE.test(it.searchText));

      // STRICT: Must match an active/12-month-recent rostered wrestler OR an explicit Schenectady/Niskayuna-Schenectady team press story
      if (!matched && !isTeamPress) continue;

      const ach = matched ? detectAchievement(it.searchText) : null;
      if (matched && ach) {
        if (!achievementsByWrestler[matched.slug]) achievementsByWrestler[matched.slug] = [];
        if (!achievementsByWrestler[matched.slug].some((a) => a.label === ach.label && a.date === it.date)) {
          achievementsByWrestler[matched.slug].push({ label: ach.label, category: ach.category, date: it.date });
        }
      }

      if (matched) {
        const offseasonPerformance = extractOffseasonPerformance(it.searchText, it);
        if (offseasonPerformance) {
          if (!offseasonByWrestler[matched.slug]) offseasonByWrestler[matched.slug] = [];
          const duplicate = offseasonByWrestler[matched.slug].some((entry) => entry.url === it.url || entry.title.toLowerCase() === it.title.toLowerCase());
          if (!duplicate) offseasonByWrestler[matched.slug].push({
            date: it.date, timestamp: it.timestamp, source: it.source, url: it.url,
            title: it.title,
            team: matched.team,
            wrestler: matched.name,
            style: offseasonPerformance.style,
            event: offseasonPerformance.event,
            record: offseasonPerformance.record,
            wins: offseasonPerformance.wins,
            losses: offseasonPerformance.losses,
            matches: offseasonPerformance.matches,
            recordScope: offseasonPerformance.recordScope,
            placement: offseasonPerformance.placement,
            achievementType: offseasonPerformance.achievementType,
            ageGroup: offseasonPerformance.ageGroup,
            weightClass: offseasonPerformance.weightClass,
            year: offseasonPerformance.year,
            evidence: String(it.searchText || '').slice(0, 360)
          });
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

  // Retain a rolling recent-news window and a longer off-season result ledger.
  // Career/off-season entries must not disappear just because an RSS query misses one run.
  const now = Date.now();
  const recentCutoff = now - (45 * 24 * 60 * 60 * 1000);
  const priorArticles = (Array.isArray(previous.articles) ? previous.articles : []).filter((item) => {
    const ts = getArticleTimestamp(item);
    return ts >= recentCutoff;
  });
  const articleMap = [];
  const seenArticleUrls = new Set();
  const seenArticleTitles = new Set();
  for (const item of [...verified, ...priorArticles]) {
    const urlKey = String(item.url || '').trim().toLowerCase();
    const titleKey = String(item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if ((urlKey && seenArticleUrls.has(urlKey)) || (titleKey && seenArticleTitles.has(titleKey))) continue;
    if (urlKey) seenArticleUrls.add(urlKey);
    if (titleKey) seenArticleTitles.add(titleKey);
    articleMap.push(item);
  }
  const retainedArticles = articleMap.sort((a, b) => getArticleTimestamp(b) - getArticleTimestamp(a));

  const mergedAchievements = {};
  for (const collection of [previous.achievementsByWrestler || {}, achievementsByWrestler]) {
    for (const [slug, entries] of Object.entries(collection)) {
      if (!Array.isArray(entries)) continue;
      if (!mergedAchievements[slug]) mergedAchievements[slug] = [];
      for (const entry of entries) {
        const key = [entry.label, entry.category, entry.date].map((v) => String(v || '').toLowerCase()).join('|');
        if (!mergedAchievements[slug].some((old) => [old.label, old.category, old.date].map((v) => String(v || '').toLowerCase()).join('|') === key)) {
          mergedAchievements[slug].push(entry);
        }
      }
    }
  }

  const mergedOffseason = {};
  for (const collection of [previous.offseasonByWrestler || {}, offseasonByWrestler]) {
    for (const [slug, entries] of Object.entries(collection)) {
      if (!Array.isArray(entries)) continue;
      if (!mergedOffseason[slug]) mergedOffseason[slug] = [];
      for (const entry of entries) {
        const urlKey = String(entry.url || '').trim().toLowerCase();
        const titleKey = String(entry.title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const sameEntry = mergedOffseason[slug].some((old) => {
          const oldUrl = String(old.url || '').trim().toLowerCase();
          const oldTitle = String(old.title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
          return (urlKey && oldUrl && oldUrl === urlKey) ||
            (titleKey && oldTitle && oldTitle === titleKey && String(old.date || '') === String(entry.date || ''));
        });
        if (!sameEntry && (urlKey || titleKey)) mergedOffseason[slug].push(entry);
      }
    }
  }
  for (const entries of Object.values(mergedOffseason)) {
    entries.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    entries.splice(60);
  }

  const payload = {
    ok: true,
    source: 'github-actions-10h-news',
    wrestlingOnly: true,
    rosterOnly: true,
    postGradWindowMonths: 12,
    eligibleWrestlerCount: matchers.length,
    syncedAt: new Date().toISOString(),
    ttlSeconds: 36000,
    achievementsByWrestler: mergedAchievements,
    offseasonByWrestler: mergedOffseason,
    sourcesMonitored: ['CNY Wrestling public athlete history', 'FloWrestling public articles and public event pages', 'Trackwrestling public viewer reports / FloWrestling event hubs', 'USA Bracketing public event pages when indexed', 'New York USA Wrestling', 'USA Wrestling / TheMat', 'Grappler Gold', 'New York Wrestling News', 'The Daily Gazette', 'Times Union', 'NHSCA, Fargo, Super 32, Journeymen, USA Wrestling Nationals and regional event coverage when publicly indexed'],
    articles: retainedArticles.slice(0, 28)
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${payload.articles.length} verified roster-only news articles to data/news-latest.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
