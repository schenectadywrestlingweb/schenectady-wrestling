# Schenectady Patriots Wrestling — v4.9.0 / v101

## Implemented in this build

- Explicit data provenance registry at `data/data-provenance.json`.
- New Off-Season Performance Center with filters for period, style, and division.
- Explicit metadata policy: the ledger excludes records that lack both a period and a style; no freestyle auto-classification.
- Girls' in-season freestyle and girls' off-season freestyle are distinct policy values.
- Importer date extraction returns `null` when no date is present.
- Direct URL import pauses for a coach-entered, verified `YYYY-MM-DD` date when the source omits it.
- Pasted text import refuses to guess a missing event date.
- Unknown result methods remain `UNK`, not `DEC`.
- Cloud-vault helper reports the actual local-only architecture instead of claiming remote hydration.
- Cache-clearing notice no longer claims that a source refresh occurred.
- Service worker cache version bumped to v101.

## Verified

- `npm run test:all`
- `node --check assets/js/site-app.js`
- `node --check netlify/functions/import-results.mjs`
- `node --check sw.js`

## Work intentionally not represented as complete

A static code package cannot create or configure the user's Netlify environment variables, third-party email/push credentials, secure registration provider, database, or shared photo storage. Nor can it invent missing tournament results or images. The current site remains manual/static until the owner configures and deploys an authenticated persistence service. This build avoids claiming otherwise.

## Recommended next migration

Move roster, bouts, tournament placements, and career history into a normalized schema and make all views consume it. The current app contains legacy roster literals and numerous dependent renderers; this should be migrated with generated compatibility adapters and golden-data comparisons, not a regex replacement. Once the schema is stable, the same records can back the Coach Center, public profiles, leaderboards, and alumni archive.
