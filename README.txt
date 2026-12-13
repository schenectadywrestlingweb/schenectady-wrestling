SCHENECTADY PATRIOTS WRESTLING — COMPLETE WEBSITE BUNDLE (v4.0.0)
====================================================================

RELEASE NOTES (v4.0.0 — December 2026)
-------------------------------------
• Includes the complete v3 responsive site rebuild and all existing program tools.
• Adds a rotating, scheduled importer for public CNY Wrestling athlete career pages.
  It builds season-by-season prior-year match history and serves it inside the
  existing individual wrestler profile / career history panel.
• Seeds a source index from the existing site roster: 84 listed boys/girls athlete
  entries, with 38 exact CNY profile URLs already verified in the previous bundle.
  Successful CNY team syncs can add more verified profile URLs automatically.
• Expands the existing 10-hour News Wire searches to batch-search every listed
  athlete name across wrestling sources and regional coverage.
• Adds source-reported off-season performance records/placements to the same
  individual wrestler history panel. It does not create another News page, another
  roster, or a second honors system.
• Adds a source policy registry documenting data coverage and access limits.
• Improves the source wording so public article/snippet evidence is not presented
  as a complete official match ledger.
• Service-worker cache upgraded to v39; package version upgraded to 4.0.0.

WHAT IS INCLUDED
----------------
index.html                    Page shell and existing program/content sections.
assets/css/patriots.css        Responsive visual system and championship styling.
assets/js/site-app.js          Application logic, existing features and profile history UI.
assets/js/site-status.js       CNY result freshness badge.
assets/js/site-shell.js        Mobile quick-tab behavior and site shell helpers.
tailwind.css                   Prebuilt Tailwind styles.
src/tailwind.css               Tailwind source stylesheet.
data/cny-latest.json           Latest published CNY roster/schedule/result snapshot.
data/cny-status.json           CNY sync health and freshness details.
data/news-latest.json          Existing News Wire plus source-reported off-season entries.
data/wrestler-index.json       Existing site roster names and known verified CNY profile URLs.
data/wrestler-career-history.json  Multi-season public CNY athlete history cache.
data/wrestler-career-history-status.json  History importer coverage and last-run status.
data/wrestling-source-policy.json Source coverage, deduplication and access rules.
netlify/functions/              Existing APIs plus shared career/off-season parsers and history endpoint.
.github/workflows/              Scheduled CNY, career-history and news workflows.
scripts/                        CNY, career-history, News Wire synchronization and parser tests.
sw.js                            PWA/offline behavior and v39 cache version.
netlify.toml                     Netlify redirects, headers, build and function settings.

NO DUPLICATE FEATURES
---------------------
This release extends features that already existed:
• Prior-season match history is shown inside each existing wrestler profile history
  panel. The current-season match log remains separate and is not repeated.
• School folkstyle season records are kept separate from freestyle / Greco-Roman /
  off-season achievements so the totals are not incorrectly combined.
• Off-season achievements are appended in the same career-history panel; no new
  profile page, news page, roster or honors section is added.
• The existing News Wire remains the one team/news feed. Source searches are widened
  rather than creating another news feed.

ROSTER INDEX AND INITIAL COVERAGE
---------------------------------
The initial index contains the 84 athlete entries already listed in the site bundle
(51 boys and 33 girls). The 38 profile URLs in the initial file are exact CNY profile
links already present and verified in the source site bundle. The index is not a claim
that all 84 histories have already been downloaded.

At bundle preparation, the career-history cache is seeded but empty (0 downloaded
profiles). The build environment could not fetch the external athlete pages, so the
initial history import must run from GitHub Actions after this bundle is committed.
The scheduled workflow processes up to 24 linked profiles each day, retains existing
successful data when a source fails, and rotates through the known links. A successful
CNY boys/girls team sync can add exact CNY profile links for any additional roster
members. The first complete pass therefore depends on how many of the 84 listed
athletes have public CNY profile URLs and whether CNY permits the runner to fetch them.

The public CNY page may have a limited number of historical seasons. The importer
records the seasons and bout rows actually published by that athlete page; it does not
invent missing seasons, bouts, records or opponent names.

DATA SOURCES AND UPDATE BEHAVIOR
--------------------------------
1. CNY Wrestling public athlete history
   • Daily workflow: .github/workflows/career-history-sync.yml at 05:30 UTC.
   • Up to 24 public athlete profile URLs are checked per run, with a short delay
     between requests. The cursor rotates to revisit linked athletes regularly.
   • data/wrestler-career-history.json stores per-season W-L totals and parsed bout
     rows; data/wrestler-career-history-status.json reports coverage and failures.
   • The profile page first uses this published snapshot. When a profile snapshot is
     missing or older than seven days, it can also request /api/wrestler-history.

2. FloWrestling / Trackwrestling
   • The existing News Wire searches public articles, indexed event pages and public
     event-result mentions for every site-listed athlete name.
   • Trackwrestling's viewer pages expose season match/team reports only when the
     team has made the reports public. Trackwrestling's fan-facing event tools are
     moving into FloWrestling event hubs.
   • FloWrestling's detailed athlete results, full match history and full rankings may
     require a subscription. This bundle only uses public material and never attempts
     to retrieve subscriber-only data.

3. USA Bracketing
   • The News Wire searches public/indexed references to USA Bracketing events.
   • The main USA Bracketing site currently directs visitors to sign in or create an
     account. The importer does not use personal accounts, authenticated exports,
     undocumented APIs or private event data. If an event page is not public/indexed,
     it cannot be automatically imported by this workflow.

4. New York USA Wrestling / USA Wrestling / TheMat
   • Public state and national wrestling stories, rankings, athlete-of-the-week items,
     Fargo coverage and event recaps are included in the existing News Wire searches.

5. Regional wrestling and local news
   • Public articles from CNY Wrestling, Grappler Gold, New York Wrestling News,
     MatScouts, InterMat, The Daily Gazette, Times Union and other configured local
     publishers are searched where indexed.

NEWS WIRE WORKFLOW
  .github/workflows/news-sync.yml runs every 10 hours year-round. It searches both
  team-level coverage and batches containing the names of all listed boys and girls
  athletes. It only attaches an individual item when an exact rostered athlete name
  is found in the title/snippet text. Public source-reported records and placements
  are only extracted when the text explicitly states a W-L record or finish. Those
  entries are not added to school-season W-L totals.

  The existing News Wire data remains in data/news-latest.json. Article and off-season
  entries are deduplicated using URL/title keys and wrestler slugs. General headlines
  use a rolling 45-day window, while source-reported off-season records/placements are
  retained as a per-wrestler ledger (up to 60 entries each) across scheduled runs. The
  source policy is documented in data/wrestling-source-policy.json.

  Important: Google News RSS provides indexed headlines and snippets, not guaranteed
  full article text or a structured result API. An item can be missed when an event
  page is not indexed, a snippet omits the athlete name/result, or the publisher
  restricts its data. Public news discovery is not a replacement for official event
  result ledgers. Every imported off-season item retains its source and link so a
  family/coach can verify it at the publisher.

DEPLOYMENT — IMPORTANT
----------------------
Deploy the COMPLETE repository from GitHub to Netlify. Do not deploy only index.html.
The API functions, workflows, scripts, source data and service worker are part of the
working site.

Recommended steps:
  1. Commit the full contents of this bundle to the GitHub repository connected to
     Netlify. Ensure GitHub Actions is enabled for the repository.
  2. Confirm Netlify is using the provided netlify.toml settings.
  3. In Netlify Site configuration -> Environment variables, create:
       COACH_PIN = a new random private PIN (recommend 12+ digits)
  4. Deploy/trigger a fresh Netlify deploy after saving the environment variable.
  5. In GitHub Actions, manually run in this order if you want to start the imports
     immediately: CNY Wrestling Auto-Sync, Wrestler Career History Auto-Sync, then
     Wrestling News Wire Auto-Sync. Their regular schedules then maintain the data.
  6. Inspect the Actions logs and data/wrestler-career-history-status.json for actual
     profile coverage. A green workflow alone does not mean every athlete has a
     public history page.

COACH SECURITY
--------------
A previous version exposed a setup PIN in public JavaScript. That old PIN must be
considered compromised and must not be reused. Choose a new COACH_PIN, keep it only
in Netlify environment variables, and never commit it to GitHub or browser code.
Protected coach writes, forced live refreshes, backups and private CSV exports fail
closed when the environment variable is missing or the supplied PIN is incorrect.

DEVELOPMENT
-----------
• Node.js 20 is used by GitHub Actions.
• npm install installs the Netlify Blobs package and Tailwind build dependency.
• npm run build:css rebuilds tailwind.css from src/tailwind.css.
• npm run sync:cny forces the static CNY sync script (requires network access).
• npm run sync:career runs one rotating batch of public CNY athlete histories.
• npm run sync:news updates the existing News Wire and off-season source snapshot.
• npm run test:career and npm run test:offseason run parser regression fixtures.
• npm run sync:all runs CNY, career history and news syncs in sequence.
• Bump CACHE_NAME in sw.js when changing files that should refresh in the PWA cache.

SUPPORT / TROUBLESHOOTING
------------------------
• Career history not appearing: inspect the career-history status JSON and the GitHub
  Actions log. Confirm the wrestler has an exact public CNY profile URL.
• Source-reported off-season result missing: the source may not be indexed, the
  athlete name/result may not appear in the RSS snippet, or the source may require
  login/subscription. No unsupported identity match or result is fabricated.
• Results badge stale/amber: inspect data/cny-status.json and the latest CNY workflow.
• News wire not current: inspect the Wrestling News Wire Auto-Sync workflow.
• Coach PIN rejected: confirm COACH_PIN is set in Netlify and redeploy after changes.
• Cloud vault offline: confirm Netlify Functions and Netlify Blobs are available.
• Cached page after deploy: refresh the browser; this bundle increments the service
  worker cache to v39. Some installed PWAs may need one refresh to update.
