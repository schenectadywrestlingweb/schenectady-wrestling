import { getStore } from '@netlify/blobs';
import { extractDateText, parsePublishedTimestamp, formatPublishedDate } from './_lib/news-date.mjs';

const CACHE_KEY = 'news-feed/latest';

async function readNewsCache() {
  try {
    const store = getStore('schenectady-vault');
    return await store.get(CACHE_KEY, { type: 'json' });
  } catch (_) {
    return null;
  }
}

async function writeNewsCache(payload) {
  try {
    const store = getStore('schenectady-vault');
    await store.setJSON(CACHE_KEY, payload);
  } catch (_) {
    // Best-effort cache
  }
}

/**
 * Schenectady Patriots Wrestling — Automatic 24-Hour Wrestling-Only News & Achievement Feed (Netlify Function)
 * Fast, timeout-safe Netlify serverless function (completes well under 10s free-tier limit):
 *   1. Pulls LIVE active rosters from CNY Wrestling Boys (#0258) & Girls (#0931),
 *      plus 12th-grade graduates for up to 6 months post-graduation (July 1 – Dec 31).
 *   2. Pulls Daily Gazette & Times Union team coverage for Schenectady Patriots & Niskayuna-Schenectady Girls.
 *   3. Searches wrestling-only sources year-round (folkstyle, freestyle, Greco-Roman):
 *      FloWrestling, TrackWrestling, USA Bracketing, NY-USAW, TheMat / USA Wrestling,
 *      CNY Wrestling, MatScouts, InterMat, SBLive, MaxPreps, Daily Gazette, Times Union,
 *      NEWS10, WNYT 13, CBS6 Albany, Fargo, NHSCA, Super 32, Journeymen.
 *   4. Strictly enforces wrestling-only content, excludes college news, and auto-detects major
 *      end-season & off-season honors (e.g., Freestyle State Champion/Medalist, NYSPHSAA State Medalist)
 *      to display on individual wrestler stat profiles.
 */

const BOYS_URL = 'https://www.cnywrestling.com/ii/teams/?id=0258';
const GIRLS_URL = 'https://www.cnywrestling.com/ii/teams/?id=0931';
const CACHE_TTL_SECONDS = 900; // Keep the live fallback short-lived; the scheduled JSON snapshot is the primary feed.
const CNY_TIMEOUT_MS = 3500;
const RSS_TIMEOUT_MS = 4200;

const COLLEGE_NEWS_RE = /\b(ncaa|naia|njcaa|ncsa|collegiate|intercollegiate|college\s+wrestling|college\s+recruiting|university|redshirt|transfer\s+portal|big\s+ten|eiwa|ncsasports\.org)\b|\.edu\//i;
const WRESTLING_ONLY_RE = /\b(wrestling|wrestler|wrestlers|freestyle|greco[\s\-]?roman|folkstyle|grappler|grappling|flowrestling|trackwrestling|usabracketing|ny[\s\-]?usaw|usa\s+wrestling|themat|matscouts|intermat|cnywrestling|fargo|nhsca|super\s*32|journeymen|dual\s+meet|tech\s+fall|pinned|mat\s+classic|nysphsaa)\b/i;
const LOCAL_PAPER_RE = /(dailygazette\.com|timesunion\.com|\bdaily\s+gazette\b|\btimes\s+union\b)/i;
const BASIC_PROFILE_URL_RE = /(flowrestling\.org\/(people|teams|athletes|events|results|brackets|rankings|collections|signup)|^https?:\/\/(www\.)?flowrestling\.org\/?$|trackwrestling\.com|usabracketing\.com|matboss\.com|intermatwrestle\.com\/rankings)/i;
const BASIC_PROFILE_TITLE_RE = /^([A-Za-z'\-\.\s]+\s*[-|–—]\s*(FloWrestling|TrackWrestling|USA Bracketing|MatScouts)|FloWrestling\s*[-|–—]|(Wrestler\s+Profile|Team\s+Roster|Brackets|Results)\b)/i;
const ACTIVE_BOYS_FALLBACK = ["Jayvion Baker", "Javion Briscoe", "Kazier Brown", "Raheem Brown", "Kelvin Chattergoon", "Kaimar Christmas", "Cassius Clay", "Mohammad Davi", "Syquel Dearaujo", "Ja'son Deere", "Calvin Dillard", "Dakota Downs", "Javier Drepaul", "Yazeed Eltayeb", "Joseph Epperson", "Malek Fittahey", "Jahnai Folds", "Daniel Gonzalez", "Randy Gonzalez", "Jonathan Horn", "Sean Jenkins", "Cheyshawn Jones", "Xzavion Jones", "Michael Kinne", "Ritesh Lalman", "Jhorwan Legreaux", "Bladge Letlough", "Michael Mercier", "Davi Mills", "Abdullah Monassar", "Joseph Moore", "Kevin Myers", "Sachin Omarao", "Josue Ortega", "Steven Persaud", "Modasir Rahman", "Vivek Ramkissoon", "Leandro Ramos", "Keyshawn Rowe", "Ahzamel Ruise", "Joshua Secharan", "Gamal Sharhan", "Ethan Sookraj", "Navier Sutherland", "Ahmari Tanner", "Aaron Thompson", "Immanuel Tolliver", "Eliezer Ventura", "Oliver Verret", "Jamelle Ward", "Darious White"];
const ACTIVE_GIRLS_FALLBACK = ["Leilani Baez", "Charlotte Blair", "Davia Brown", "Mia Chisholm", "Iliana Cross", "Emillie Cuevas", "Khloe Dalberiste", "Josmary Davila", "Hannah Eggert", "Amy Erikson", "Anaya Figueroa", "Alexa Guzewski", "Lydia Guzman", "Jade Hanton", "Akshara Kumar", "Eva Meshkov", "Anaiece Montimore", "Natalie Neil", "Blessie Ngoto Waldo", "Caitlin Oppong", "Bhavya Pandey", "Santika Patrick", "Aaliyah Pigeon", "Annabella Pigeon", "Alexcya Polk", "Cheamoni Rawlins", "Mandeep Riar", "Maddie Salvi", "Natalie Santiago", "Va'jahnay Sturdivant", "Karalyn Villalongo", "Aniyah West", "Ni'yelli Woods"];
const RECENT_12M_GIRLS = ["Ella Gregg"];
const RECENT_12M_BOYS = [];

function isBasicProfileOrNonNews(item) {
  const u = String(item.url || '');
  const t = String(item.title || '').trim();
  const s = String(item.source || '').trim();
  if (BASIC_PROFILE_URL_RE.test(u)) return true;
  if (BASIC_PROFILE_TITLE_RE.test(t)) return true;
  if (/flowrestling/i.test(s) || /flowrestling\.org/i.test(u)) {
    if (!/flowrestling\.org\/articles\//i.test(u) && t.split(/\s+/).length < 6) return true;
  }
  return false;
}
const BOYS_TEAM_RE = /\bschenectady\b[\s\S]{0,60}\b(wrestling|wrestler|wrestlers|patriots)\b|\b(wrestling|wrestler|wrestlers|patriots)\b[\s\S]{0,60}\bschenectady\b/i;
const GIRLS_TEAM_RE = /\b(niskayuna[\s\-–]+schenectady|schenectady[\s\-–]+niskayuna)\b|\b(niskayuna[\s\S]{0,80}schenectady|schenectady[\s\S]{0,80}niskayuna)\b[\s\S]{0,80}\b(girls|wrestling)\b/i;

async function fetchTextSafe(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, timeoutMs || 4000);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'SchenectadyWrestlingHub/1.0' },
      signal: controller.signal
    });
    return res.ok ? await res.text() : '';
  } catch (e) {
    return '';
  } finally {
    clearTimeout(timer);
  }
}

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeXml(String(html || '').replace(/<[^>]+>/g, ' '));
}

function toFirstLast(rawName) {
  const s = String(rawName || '').trim();
  if (!s) return '';
  if (s.indexOf(',') !== -1) {
    const parts = s.split(',');
    return (parts.slice(1).join(' ').trim() + ' ' + parts[0].trim()).trim();
  }
  return s;
}

function toSlug(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function extractRosterNames(html, seniorsOnly) {
  const withStats = [];
  const otherActive = [];
  const seen = {};
  const rowRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let rowMatch;
  while ((rowMatch = rowRegex.exec(html)) !== null) {
    const cells = [];
    const cellRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
    let cMatch;
    while ((cMatch = cellRegex.exec(rowMatch[1])) !== null) {
      cells.push(cMatch[1]);
    }
    if (cells.length < 3) continue;
    if (!/wrestler\.php\?id=\d+/i.test(cells[0])) continue;
    const displayName = toFirstLast(stripTags(cells[0]));
    const gradeText = stripTags(cells[1]);
    const rec = stripTags(cells[2]);
    if (!displayName || displayName.toLowerCase() === 'name') continue;
    if (seniorsOnly && !/^(12|sr\.?|senior)$/i.test(gradeText)) continue;
    const key = displayName.toLowerCase();
    if (seen[key]) continue;
    seen[key] = true;
    if (rec && rec !== '0-0') withStats.push(displayName);
    else otherActive.push(displayName);
  }
  return withStats.concat(otherActive);
}

function mergeUniqueNames(primary, extra) {
  const seen = {};
  const out = [];
  primary.concat(extra).forEach(function (name) {
    const key = String(name || '').toLowerCase().trim();
    if (!key || seen[key]) return;
    seen[key] = true;
    out.push(name);
  });
  return out;
}

function escapeRegex(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildRosterMatchers(boysNames, girlsNames) {
  const matchers = [];
  boysNames.forEach(function (name) {
    if (name.split(/\s+/).length < 2) return;
    matchers.push({ name: name, slug: toSlug(name), team: 'boys', re: new RegExp('\\b' + escapeRegex(name) + '\\b', 'i') });
  });
  girlsNames.forEach(function (name) {
    if (name.split(/\s+/).length < 2) return;
    matchers.push({ name: name, slug: toSlug(name), team: 'girls', re: new RegExp('\\b' + escapeRegex(name) + '\\b', 'i') });
  });
  return matchers;
}

function findMatchedRosterWrestler(text, matchers) {
  for (let i = 0; i < matchers.length; i++) {
    if (matchers[i].re.test(text)) {
      return matchers[i];
    }
  }
  return null;
}

function isCollegeNews(item) {
  const combined = (item._searchText || item.title || '') + ' ' + (item.source || '') + ' ' + (item.url || '');
  return COLLEGE_NEWS_RE.test(combined);
}

function isWrestlingNews(item) {
  const combined = (item._searchText || item.title || '') + ' ' + (item.source || '') + ' ' + (item.url || '');
  return WRESTLING_ONLY_RE.test(combined);
}

function isLocalTeamArticle(item) {
  if (!item._allowTeamPress) return false;
  const sourceAndUrl = (item.source || '') + ' ' + (item.url || '') + ' ' + (item._searchText || '');
  if (!LOCAL_PAPER_RE.test(sourceAndUrl)) return false;
  const text = item._searchText || item.title || '';
  if (item.team === 'girls') return GIRLS_TEAM_RE.test(text);
  return BOYS_TEAM_RE.test(text);
}

function detectMajorAchievement(text) {
  const t = String(text || '');
  if (/\b(fargo|nhsca|super\s*32|usa\s+wrestling\s+nationals|national\s+championships?|women['’]s\s+nationals|u\.?s\.?\s+open)\b/i.test(t)) {
    if (/\b(national\s+champion|champion|title|gold|1st|first\s+place|wins\s+national|captures\s+national)\b/i.test(t)) {
      return { label: /fargo/i.test(t) ? 'Fargo National Champion' : (/nhsca/i.test(t) ? 'NHSCA National Champion' : 'National Champion'), category: 'National Title' };
    }
    if (/\b(all[\s\-]?american|medalist|medal|podium|places|placed|2nd|3rd|4th|5th|6th|7th|8th|runner[\s\-]?up|silver|bronze)\b/i.test(t)) {
      return { label: /fargo/i.test(t) ? 'Fargo All-American' : (/nhsca/i.test(t) ? 'NHSCA All-American' : (/super\s*32/i.test(t) ? 'Super 32 Medalist' : 'National Medalist / All-American')), category: 'National Place' };
    }
  }
  if (/\b(northeast|eastern|usa\s+wrestling)\s+regional\b|\bregional\s+champion/i.test(t) && /\b(champion|title|gold|1st|first\s+place|wins|captures)\b/i.test(t)) {
    return { label: /freestyle/i.test(t) ? 'Freestyle Regional Champion' : 'Regional Champion', category: 'Regional Title' };
  }
  if (/freestyle/i.test(t) && /\b(state|ny[\s\-]?usaw|new\s+york)\b/i.test(t)) {
    if (/\b(champion|title|gold|1st|first\s+place|wins)\b/i.test(t)) {
      return { label: 'Freestyle State Champion', category: 'State Title' };
    }
    if (/\b(medalist|medal|podium|places|placed|2nd|3rd|4th|5th|6th|runner[\s\-]?up|silver|bronze)\b/i.test(t)) {
      return { label: 'Freestyle State Medalist', category: 'State Place' };
    }
  }
  if (/greco/i.test(t) && /\b(state|ny[\s\-]?usaw|new\s+york)\b/i.test(t)) {
    if (/\b(champion|title|gold|1st)\b/i.test(t)) {
      return { label: 'Greco-Roman State Champion', category: 'State Title' };
    }
    if (/\b(medalist|medal|podium|places|placed|2nd|3rd|4th|5th|6th)\b/i.test(t)) {
      return { label: 'Greco-Roman State Medalist', category: 'State Place' };
    }
  }
  if (/\b(nysphsaa|state\s+championship|state\s+tournament)\b/i.test(t)) {
    if (/\b(state\s+champion|wins\s+state\s+title|captures\s+state|state\s+title)\b/i.test(t)) {
      return { label: 'NYSPHSAA State Champion', category: 'State Title' };
    }
    if (/\b(state\s+medalist|podium|places|placed|2nd|3rd|4th|5th|6th|runner[\s\-]?up|all[\s\-]?state)\b/i.test(t)) {
      return { label: 'NYSPHSAA State Medalist', category: 'State Place' };
    }
  }
  if (/\bsection\s+(2|ii)\b/i.test(t)) {
    if (/\b(champion|title|wins\s+section)\b/i.test(t)) {
      return { label: 'Section II Champion', category: 'Sectional Place' };
    }
    if (/\b(medalist|podium|places|placed|2nd|3rd|4th|5th|6th|runner[\s\-]?up)\b/i.test(t)) {
      return { label: 'Section II Placewinner', category: 'Sectional Place' };
    }
  }
  return null;
}

function chunkNames(names, size) {
  const chunks = [];
  for (let i = 0; i < names.length; i += size) {
    chunks.push(names.slice(i, i + size));
  }
  return chunks;
}

function parseRssItems(xml, fallbackTeam, fallbackSource, allowTeamPress) {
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
    const rawDesc = stripTags(descM ? descM[1] : '');
    const link = decodeXml(linkM ? linkM[1] : '');
    const source = decodeXml(srcM ? srcM[1] : (fallbackSource || 'Wrestling News'));

    const cleanTitle = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim() || rawTitle;
    if (!cleanTitle || !link) continue;
    const ts = parsePublishedTimestamp(publishedText);
    const dateLabel = formatPublishedDate(ts);
    items.push({
      team: fallbackTeam,
      title: cleanTitle,
      _searchText: cleanTitle + ' ' + rawDesc,
      _allowTeamPress: Boolean(allowTeamPress),
      source: source,
      date: dateLabel,
      timestamp: ts,
      publishedAt: ts ? new Date(ts).toISOString() : '',
      url: link
    });
  }
  return items;
}

async function fetchGoogleNewsRss(query, fallbackTeam, fallbackSource, limit, allowTeamPress) {
  const url = 'https://news.google.com/rss/search?q=' + encodeURIComponent(query) + '&hl=en-US&gl=US&ceid=US:en';
  const xml = await fetchTextSafe(url, RSS_TIMEOUT_MS);
  if (!xml) return [];
  return parseRssItems(xml, fallbackTeam, fallbackSource, allowTeamPress).slice(0, limit || 10);
}

async function fetchEligibleCnyNames() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1..12
  // Keep graduates eligible for a full 12 months post-roster
  const prevSeasonParam = String(month >= 7 ? year - 1 : year - 2);

  const [boysHtml, girlsHtml, prevBoysHtml, prevGirlsHtml] = await Promise.all([
    fetchTextSafe(BOYS_URL, CNY_TIMEOUT_MS),
    fetchTextSafe(GIRLS_URL, CNY_TIMEOUT_MS),
    fetchTextSafe(BOYS_URL + '&s=' + prevSeasonParam, CNY_TIMEOUT_MS),
    fetchTextSafe(GIRLS_URL + '&s=' + prevSeasonParam, CNY_TIMEOUT_MS)
  ]);

  const currentBoys = extractRosterNames(boysHtml, false);
  const currentGirls = extractRosterNames(girlsHtml, false);
  const recentGradBoys = extractRosterNames(prevBoysHtml, true);
  const recentGradGirls = extractRosterNames(prevGirlsHtml, true);

  const finalBoys = mergeUniqueNames(currentBoys.length ? currentBoys : ACTIVE_BOYS_FALLBACK, recentGradBoys.length ? recentGradBoys : RECENT_12M_BOYS);
  const finalGirls = mergeUniqueNames(currentGirls.length ? currentGirls : ACTIVE_GIRLS_FALLBACK, recentGradGirls.length ? recentGradGirls : RECENT_12M_GIRLS);

  return {
    boysNames: finalBoys,
    girlsNames: finalGirls,
    recentGradCount: (recentGradBoys.length || RECENT_12M_BOYS.length) + (recentGradGirls.length || RECENT_12M_GIRLS.length)
  };
}

export default async (req) => {
  const url = new URL(req.url);
  const force = url.searchParams.get('force') === '1';
  const customQ = (url.searchParams.get('q') || '').trim();

  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': force ? 'no-store' : 'public, max-age=300, stale-while-revalidate=600',
    'Netlify-CDN-Cache-Control': force ? 'no-store' : ('public, durable, max-age=' + CACHE_TTL_SECONDS + ', stale-while-revalidate=1800')
  };

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers });
  }

  try {
    const { boysNames, girlsNames, recentGradCount } = await fetchEligibleCnyNames();
    const rosterMatchers = buildRosterMatchers(boysNames, girlsNames);
    let rawResults = [];

    if (customQ) {
      rawResults = await fetchGoogleNewsRss(customQ + ' wrestling -NCAA -collegiate -NCSA', 'boys', 'Wrestling News', 15, true);
    } else {
      const tasks = [
        fetchGoogleNewsRss('(site:dailygazette.com OR site:timesunion.com) ("Schenectady" OR "Schenectady Patriots") wrestling -NCAA -collegiate -NCSA', 'boys', 'Local Press', 10, true),
        fetchGoogleNewsRss('(site:dailygazette.com OR site:timesunion.com) ("Niskayuna" "Schenectady" OR "Niskayuna-Schenectady") wrestling -NCAA -collegiate -NCSA', 'girls', 'Local Press', 10, true),
        fetchGoogleNewsRss('(site:flowrestling.org OR site:trackwrestling.com OR site:usabracketing.com OR site:ny-usaw.org OR site:themat.com OR site:matscouts.com OR site:intermatwrestle.com OR site:newyorkwrestlingnews.com OR site:news10.com OR site:wnyt.com OR site:cbs6albany.com) (wrestling OR freestyle OR folkstyle) ("Schenectady" OR "Niskayuna" OR "Niskayuna-Schenectady" OR "Section 2" OR "Section II") -NCAA -collegiate -NCSA', 'boys', 'Wrestling Wire', 14, false),
        fetchGoogleNewsRss('("Schenectady" OR "Niskayuna-Schenectady" OR "Niskayuna Schenectady") (wrestling OR wrestler) (site:newyorkwrestlingnews.com OR "New York Wrestling News" OR FloWrestling OR "USA Bracketing" OR TrackWrestling) when:1y -NCAA -collegiate', 'boys', 'NY Wrestling News', 12, true)
      ];

      const styleClause = '(wrestling OR freestyle OR folkstyle OR "Greco-Roman" OR FloWrestling OR TrackWrestling OR "USA Bracketing" OR usabracketing OR "NY-USAW" OR "New York USA Wrestling" OR "New York Wrestling News" OR TheMat OR MatScouts OR Fargo OR NHSCA OR Journeymen) -NCAA -collegiate -NCSA';

      chunkNames(boysNames, 14).forEach(function (batch) {
        const namesOr = '(' + batch.map(function (n) { return '"' + n + '"'; }).join(' OR ') + ')';
        tasks.push(fetchGoogleNewsRss(namesOr + ' ' + styleClause, 'boys', 'Wrestling News', 10, false));
      });

      chunkNames(girlsNames, 14).forEach(function (batch) {
        const namesOr = '(' + batch.map(function (n) { return '"' + n + '"'; }).join(' OR ') + ')';
        tasks.push(fetchGoogleNewsRss(namesOr + ' ' + styleClause, 'girls', 'Wrestling News', 10, false));
      });

      const settled = await Promise.allSettled(tasks);
      settled.forEach(function (r) {
        if (r.status === 'fulfilled' && Array.isArray(r.value)) {
          rawResults = rawResults.concat(r.value);
        }
      });
    }

    const seen = {};
    const verified = [];
    const achievementsByWrestler = {};

    rawResults.forEach(function (it) {
      if (isCollegeNews(it)) return;
      if (isBasicProfileOrNonNews(it)) return;
      if (!isWrestlingNews(it)) return;
      const match = findMatchedRosterWrestler(it._searchText || it.title, rosterMatchers);
      const localTeam = !match && isLocalTeamArticle(it);
      if (!match && !localTeam) return;
      const key = it.title.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;

      const ach = match ? detectMajorAchievement(it._searchText || it.title) : null;
      if (match && ach) {
        if (!achievementsByWrestler[match.slug]) achievementsByWrestler[match.slug] = [];
        const exists = achievementsByWrestler[match.slug].some(function (x) { return x.label === ach.label; });
        if (!exists) {
          achievementsByWrestler[match.slug].push({
            label: ach.label,
            category: ach.category,
            date: it.date
          });
        }
      }

      verified.push({
        team: match ? match.team : it.team,
        matchedWrestler: match ? match.name : '',
        achievement: ach,
        title: it.title,
        source: it.source,
        date: it.date,
        timestamp: it.timestamp,
        url: it.url
      });
    });

    verified.sort(function (a, b) {
      return (b.timestamp || 0) - (a.timestamp || 0);
    });

    const payload = {
      ok: true,
      source: 'live',
      wrestlingOnly: true,
      rosterOnly: true,
      localPressIncluded: ['The Daily Gazette', 'Times Union'],
      postGradWindowMonths: 12,
      eligibleWrestlerCount: rosterMatchers.length,
      recentGradCount: recentGradCount,
      syncedAt: new Date().toISOString(),
      ttlSeconds: CACHE_TTL_SECONDS,
      achievementsByWrestler: achievementsByWrestler,
      articles: verified.slice(0, 28)
    };

    if (!customQ && (payload.articles.length > 0 || rosterMatchers.length > 0)) {
      await writeNewsCache(payload);
    } else if (!customQ && payload.articles.length === 0) {
      const cached = await readNewsCache();
      if (cached && Array.isArray(cached.articles) && cached.articles.length > 0) {
        return new Response(JSON.stringify({ ...cached, source: 'cloud-cache-fallback', degraded: true }), { status: 200, headers });
      }
    }

    return new Response(JSON.stringify(payload), { status: 200, headers });
  } catch (err) {
    const cached = await readNewsCache();
    if (cached) {
      return new Response(JSON.stringify({
        ...cached,
        source: 'cloud-cache-fallback',
        degraded: true,
        warning: String(err && err.message ? err.message : err)
      }), { status: 200, headers });
    }
    return new Response(JSON.stringify({
      ok: true,
      degraded: true,
      source: 'empty-fallback',
      syncedAt: new Date().toISOString(),
      achievementsByWrestler: {},
      articles: [],
      warning: String(err && err.message ? err.message : err)
    }), { status: 200, headers });
  }
};
