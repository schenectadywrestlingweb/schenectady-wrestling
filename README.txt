SCHENECTADY PATRIOTS WRESTLING — SITE BUNDLE (v2.3)
====================================================

UPGRADE NOTES (v2.3 — December 2026)
------------------------------------
• Advanced Schema.org @graph (see ADVANCED SCHEMA section below)
• Accessibility improvements:
  - Screen-reader live region for tab changes
  - aria-current / aria-hidden management on navigation and tab panes
  - Visually-hidden .sr-only utility + skip-to-content link
• Service Worker bumped to v34:
  - Network-first for HTML + /data/*.json (fresher results)
  - Cache-first for static assets (faster repeat visits)
  - Explicit offline shell fallback
• Stronger Netlify security headers (HSTS, XSS protection, tighter Permissions-Policy)
• Improved 404 page (on-brand, clearer messaging)
• Existing ICS calendar export and print-schedule features remain fully supported

ADVANCED SCHEMA (JSON-LD @graph)
--------------------------------
Static entities (in <head>):
  SportsOrganization  – program + district relationship + geo + sameAs (CNY)
  SportsTeam          – Boys Varsity + Girls Co-Op (gender, coach, venue)
  Person              – Head Coach Chad Languish
  SportsActivityLocation / StadiumOrArena – home venue
  WebSite             – with SearchAction
  BreadcrumbList      – primary program sections

Dynamic SportsEvent generation (runtime):
  injectDynamicSportsEventSchema() runs on init and after every live data sync.
  It reads varsitySchedule + girlsSchedule and injects a second JSON-LD block
  (#dynamic-sports-events-schema) containing:
    • next 8 upcoming meets/tournaments
    • last 3 completed duals/results
  Google Event eligibility guards:
    • name, startDate, location (Place) + location.address (PostalAddress) required
    • isValidSportsEventNode() drops incomplete nodes before publish
    • JSON round-trip check before writing to DOM
    • Full street address inlined for home duals (Pat Riley Sports Center)
    • description capped at 300 chars; image as absolute URL array
  When CNY or Google Sheets update the schedule, the schema updates automatically.

HOW RESULTS GET ONTO THE SITE
-----------------------------
1. GitHub Action "CNY Wrestling Auto-Sync" runs twice a day (10:30 PM + 6:30 AM ET) in season.
   It runs scripts/sync-cny-static.mjs, which writes:
     data/cny-latest.json  -> rosters, schedule, results, box-score bouts (what the site shows)
     data/cny-status.json  -> health report (drives the "Results verified…" badge on the site)
2. Netlify redeploys on the commit; visitors pick up the new JSON on their next page load.
3. If nothing changed, nothing is committed (no wasted Netlify deploys).

IF CNY BLOCKS THE CLOUD (the usual reason auto-update stops)
-------------------------------------------------------------
cnywrestling.com rejects many datacenter IPs (GitHub, Netlify, AWS) with HTTP 403/511.
Symptoms: the Action shows a red X, the site badge turns amber "Results as of <date> • update pending".
GitHub emails you when the Action fails. Fix options, easiest first:

  A. Run it from a normal computer (home/school IP), once a day or after meets:
       npm install --no-save playwright-core      (only needed if plain fetch is also blocked)
       npm run sync:cny
       git add data && git commit -m "sync results" && git push
     (Or use the Coach Setup bookmarklet / paste-import you already have.)

  B. Self-hosted GitHub runner on an always-on home/school computer (free, fully automatic):
       GitHub repo -> Settings -> Actions -> Runners -> New self-hosted runner, follow the steps.
       Then Settings -> Secrets and variables -> Actions -> Variables -> New: CNY_RUNNER = self-hosted

  C. Proxy: add repo secrets CNY_PROXY_SERVER (e.g. http://host:port), CNY_PROXY_USER, CNY_PROXY_PASS.

Test any time: GitHub -> Actions -> "CNY Wrestling Auto-Sync" -> Run workflow.

FILES
-----
index.html            the site (single file)
tailwind.css          pre-built styles (replaces the slow Tailwind CDN script).
                      After you add NEW Tailwind classes to index.html run:  npm install && npm run build:css
data/                 auto-written by the Actions (don't hand-edit cny-latest.json unless you bump its syncedAt)
netlify/functions/    API endpoints (vault, news, health, backup)
sw.js                 offline/cache service worker (bump CACHE_NAME if you change core assets)

SECURITY NOTE
-------------
Set COACH_PIN as an environment variable in Netlify (Site configuration -> Environment variables).
The server only enforces the PIN when that variable exists. Do not store PINs in this file.

EDITING THE "MORE WAYS TO HELP" FUNDRAISER CARDS
------------------------------------------------
Open index.html, search for  var WAYS = [  and edit/add/remove entries (title, who, how, effort, when, cat).
cat must be one of: Business, Alumni, Families, Community.
