SCHENECTADY PATRIOTS WRESTLING — WEBSITE BUNDLE v4.4.2
======================================================

PACKAGING NOTES (v74 news-update bundle polish)
-----------------------------------------------
• Restored non-empty manifest.json (PWA install / icons).
• Restored non-empty package.json with the documented npm scripts and
  @netlify/blobs + Tailwind tooling dependencies.
• Bumped service-worker cache name from v70 → v74 so clients receive this
  release cleanly after deploy.
• Added data/cny-latest.json placeholder (schema v1). Run the CNY GitHub
  Action (or npm run sync:cny against a live deploy) to populate real
  roster/schedule rows used by the news matcher.
• Compressed pin-a-thon-flyer.jpg (~1.0 MB → ~0.7 MB).
• Added Content-Security-Policy header (Netlify), sitemap.xml, and a clearer
  robots.txt. Resource preloads for critical CSS/JS retained/added.
• No application logic changes beyond the items above.


This release focuses on reliable dates, public-source results refresh, and a safe
coach-assisted import route. It preserves the existing site layout and the separate
girls freestyle competition-period categories.


WHAT CHANGED IN v4.4.2
----------------------
• Fixed cloud-vault synchronization so the four-hour CNY feed writes both its public
  feed cache and the canonical cny/latest snapshot used by health checks and backups.
  A partial persistence failure is surfaced as a storage warning without falsely
  reporting the upstream source as fresh or successful.
• Changed weekly backups to snapshot the canonical CNY data without fetching or
  overwriting it. This prevents a smaller roster-only backup run from replacing a
  newer snapshot that contains parsed individual bout rows.
• Protected pending pledge details, backup indexes and financial health totals behind
  the server-validated Coach PIN. Public vault responses no longer expose pending
  donor/contact details or backup metadata; authenticated coach responses are marked
  no-store and vary by the Coach PIN header.
• Reworked the visible CNY status chip to show checking, live, delayed, unavailable,
  or unknown freshness. It now reflects the last successful source timestamp rather
  than the time the current browser happened to load the page.
• Hardened PWA cache installation: required app-shell files must cache successfully,
  optional assets can fail independently, and activation only removes older caches
  belonging to this wrestling site (not unrelated apps on the same origin).
• Expanded public dual-meet date parsing to all twelve month names and validated
  calendar dates before importing them.
• Made the Netlify Blobs adapter lazy-loaded so pure parsing/security regression tests
  can run locally without pretending cloud storage is connected. Deployed functions
  still use the declared @netlify/blobs dependency.
• Added regression coverage for private vault projections, backup/source ownership,
  PWA cache isolation, and additional CNY date formats.
• Connected the four-hour CNY refresh to the news builder: after both public team
  pages are successfully fetched, GitHub Actions writes a compact data/cny-latest.json
  roster/schedule snapshot and commits it. The next ten-hour news run now matches
  athlete stories against current boys and girls rosters rather than relying only on
  the older baked-in fallback list. Partial dual-box-score fetches do not block a
  complete roster snapshot; failed/incomplete team-page pulls do not replace it.
• Serialized the CNY and news GitHub workflows so their data commits cannot race or
  overwrite one another. The CNY workflow now uses the repository's scoped contents
  write permission to publish only the generated public roster/schedule JSON.
• Added fixtures for snapshot freshness, source completeness, partial dual results,
  and ensuring individual bouts are not duplicated into the news roster snapshot.

WHAT CHANGED IN v4.4.1
----------------------
• News article dates now come only from a real RSS/Atom publication timestamp. A
  missing or invalid date is shown as "Date unavailable" instead of being replaced
  with the time the feed ran.
• News cards now use a consistent America/New_York display date. The News Wire checks
  the snapshot's actual syncedAt value, rejects stale/future snapshots, and falls
  back to the dynamic Netlify feed when the static snapshot is too old.
• The News Wire API cache was shortened to 15 minutes. The visible freshness indicator
  distinguishes updated data from stale/degraded data.
• Restored the public CNY refresh path that was explicitly disabled in the previous
  front-end build. It checks public boys/girls team pages, updates rosters/schedules,
  and parses a bounded number of directly linked, public dual-meet box scores.
• Added a CNY refresh endpoint with a two-hour shared cache, best-effort rate limiting,
  bounded box-score requests, source coverage reporting, and cached fallback when the
  upstream site blocks or fails. A blocked request never gets stamped as a new success.
• Added a GitHub Actions workflow to force a public CNY check every four hours.
• Added coach-PIN-protected CSV/TSV import for school-season folkstyle match rows.
  The importer validates dates, normalizes division/result/method values, skips
  duplicates, and adds the matches to the existing match ledger used by wrestler
  statistics, profile records, leaders, and the scoreboard.
• Added a separate coach-PIN-protected year-round tournament/event-summary CSV/TSV
  importer for authorized FloWrestling, Trackwrestling, USA Bracketing, NY-USAW and
  other provider exports. It updates one athlete/event record with event W-L, style,
  age group, weight, placement, source link and optional win-type subtotals without
  mixing event aggregates into bout-by-bout school-season match logs.
• The year-round event importer validates W-L totals and dates, merges repeat imports
  into the same athlete/event record, and creates a full pre-import backup before any
  changes. It is limited to 500 rows and 500 KB per upload. Girls Co-Op Freestyle rows
  must explicitly specify period=in-season or period=off-season; the importer does not
  infer that classification from style alone.
• Freestyle / Greco rows are rejected by the school-season importer. They belong in
  the existing competition-period event ledger, where Girls Co-Op Freestyle remains
  separately categorized as Girls In-Season Freestyle or Girls Off-Season Freestyle.
• Fixed Boys JV result matching so imported JV bouts are associated with the JV schedule
  rather than the varsity schedule.
• Removed stale npm commands that referenced missing importer scripts and added
  repeatable regression tests for publication dates and the match importer.
• Restored the off-season dashboard controller that was missing from the uploaded ZIP. The filters, leaderboard, style/age/year breakdowns, published report links, coach entry form, edits/removal, and recap copy now load from the cloud vault.
• Girls In-Season Freestyle is enabled only for Girls Co-Op Freestyle; it remains separate from Girls Off-Season Freestyle.
• Bumped the service-worker cache to v65 and added the restored controller to the core asset list.
  v4.4.2 advances the cache to v66 with safer required-asset handling.

AUTOMATIC DATA COVERAGE — IMPORTANT LIMITS
------------------------------------------
1. CNY public pages
   The new /api/cny-feed route pulls the public Schenectady boys and Niskayuna–
   Schenectady girls team pages. It refreshes roster and schedule fields and checks up
   to three recent directly-linked completed dualmeet.php box scores per team per run.
   Successfully parsed dual bouts are retained in the shared cache, with a maximum of
   1,600 rows. GitHub Actions requests a forced refresh every four hours. Opening the
   deployed website also uses the endpoint when its two-hour cache expires.

   The source may block cloud-server requests. In that case the endpoint preserves the
   last successful snapshot and marks it degraded/cached; it does not pretend the data
   is freshly updated. The refresh is public-only and does not use account sessions,
   proxy rotation, CAPTCHA workarounds, or private endpoints.

2. FloWrestling, Trackwrestling and USA Bracketing
   Public event pages and public viewer reports can be used when the provider/team has
   made them available. Some event content, team reports, brackets or detailed results
   may require a subscription, login, or event-specific public setting. This bundle
   does not bypass those controls and does not claim to automatically parse every
   tournament from those providers.

   For an authorized CSV/TSV export, use Coach Setup → Live Feeds & Program Settings →
   Bulk match import. Required headers:
     date,division,wrestler,opponent,result,weight
   Optional headers:
     method,score,event,sourceUrl,opponentSchool,style
   Accepted divisions include boys varsity, boys JV, and girls. Valid results are W/Win
   or L/Loss. Dates must include the year. Imports are limited to 500 rows and 500 KB
   per upload. The Coach PIN is required. Existing matches are deduplicated.

   This bulk importer is for school-season folkstyle match rows. Freestyle or
   Greco-Roman records must be entered through the existing year-round event ledger so
   the site's Girls In-Season Freestyle and Girls Off-Season Freestyle totals do not
   become mixed with one another or with school folkstyle records.
   For tournament/event summaries, use Coach Setup → Live Feeds & Program Settings →
   Bulk tournament / year-round event summary import. Required headers:
     wrestler,division,year,style,event,matches,wins
   Instead of matches and wins, a record column such as 4-1 may be used. A date may
   be supplied as eventDate instead of year; when both are present, the supplied year
   controls the event season. Optional headers:
     losses,ageGroup,period,provider,eventDate,weightClass,pinWins,techFallWins,
     majorDecisionWins,placement,eventUrl
   Supported divisions are boys varsity/JV, girls, youth/club, and alumni/open.
   Supported styles are Folkstyle, Freestyle, Greco-Roman, and All Styles. For Girls
   Co-Op + Freestyle, period is mandatory and must be in-season or off-season. All
   other event rows are classified as off-season. This importer records an event
   summary—not individual match opponents or scores—so it should only be populated
   from an authorized provider export or a coach-verified results sheet.

3. News and headlines
   The news workflow discovers indexed articles and snippets from local/regional
   publishers and wrestling sources. A headline is not a structured match result.
   Missing article publication dates remain unavailable; the workflow never substitutes
   the sync date. RSS coverage still depends on what publishers expose and what search
   indexes return.

4. Historical athlete career pages
   This uploaded v63 archive contains a retained career-history JSON snapshot (35
   profiles and 1,079 bout rows), but it does not contain the career-history importer,
   roster index/status files, or scheduled career-history workflow described in the
   older README. Therefore this bundle does NOT claim to keep every prior-season
   wrestler history automatically refreshed. That separate importer must be restored
   and validated before that automation can be enabled again.

DEPLOYMENT
----------
Deploy the complete repository to the Netlify site connected to GitHub. Do not deploy
only index.html; Netlify Functions, the workflows, scripts and service worker are part
of this release.

1. Push the complete bundle to the GitHub repository connected to Netlify.
2. Confirm Netlify uses the included netlify.toml and deploys the functions directory.
3. In Netlify Site configuration → Environment variables, set COACH_PIN to a new,
   unique secret of at least 12 characters. Never put this value in GitHub or browser
   code. Trigger a fresh deploy after setting it.
4. In GitHub repository Settings → Secrets and variables → Actions → Variables, set
   SITE_URL to the production origin, for example https://schenectadywrestling.com.
   If omitted, the CNY workflow uses that canonical domain as its default.
5. Ensure GitHub Actions is enabled. Run "CNY Public Roster & Dual Results Refresh"
   once manually after the Netlify deploy. Run "Wrestling News Wire Auto-Sync" to
   refresh the static news JSON.
6. Verify /api/cny-feed and /api/news-feed on the deployed site, then check Coach Setup
   → Maintenance / Diagnostics for last-check time, source status, roster counts and
   retained public dual bout rows.

DEVELOPMENT AND TESTS
---------------------
• Node.js 20 is used by GitHub Actions.
• npm install installs Netlify Blobs and the CSS build dependency.
• npm run sync:cny triggers a forced public CNY refresh against SITE_URL and writes a
  compact data/cny-latest.json roster/schedule snapshot when both public team pages pass.
• npm run sync:news rebuilds data/news-latest.json from the configured public RSS feeds.
• npm run sync:all runs both refreshes in sequence.
• npm run test:news-date verifies date parsing and missing-date behavior.
• npm run test:match-import verifies school-season CSV parsing, date validation,
  deduplication and freestyle/Greco separation.
• npm run test:year-round-import verifies event-summary parsing, W-L validation, stable
  athlete/event updates, date validation and Girls Co-Op freestyle periods.
• npm run test:offseason verifies the source-report parser.
• npm run test:classification verifies girls' in-season/off-season freestyle rules.
• npm run test:security checks coach authentication, rate limiting, vault privacy,
  backup-source ownership, PWA cache isolation and CSV formula-injection handling.
• npm run test:cny-parser checks public dual-meet bout parsing and valid calendar dates.
• npm run test:cny-snapshot checks freshness/source validation for the roster snapshot
  used by the scheduled news workflow.
• npm run test:all runs the full available regression suite.

VISUAL / DATA DESIGN
-------------------
The existing dark Patriots visual style, current roster/history sections, scoreboard,
news wire, coach tools and PWA structure are preserved. This release avoids adding
parallel News or Roster pages. Imported school-season bouts flow into the existing
matchLogs-based wrestler stat calculations, and the girls freestyle competition-period
ledger remains a separate source of truth.
