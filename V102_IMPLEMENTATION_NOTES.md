# Schenectady Patriots Wrestling — v5.0.0 / Service Worker v102

## Implemented in this package

- Supabase PostgreSQL migration for wrestlers, seasons, roster assignments, events, bouts, placements, team event summaries, source provenance, import batches, youth registrations, albums, photo submissions, subscriptions, and announcements.
- RLS enabled for application tables. Public reads are limited to public archive data and coach-approved photos/announcements. Youth registrations and subscription addresses have no public read policy. Unverified historical bout and season-summary rows are hidden from public reads.
- One-time legacy JSON importer for current roster identities, season summaries, historical bout rows, tournament team summaries, and immutable source snapshots. It preserves unknown dates/methods/styles/periods rather than guessing.
- Netlify youth-registration function with server-only Supabase key, validation, honeypot, optional Cloudflare Turnstile, coach email notification, and parent receipt when Resend is configured. Medical notes and date of birth are not sent/stored by this public form.
- Youth email subscription flow with double opt-in confirmation and unsubscribe endpoint. Resend must be configured.
- Parent/coach email OTP photo submission page. Uploads go to a private pending bucket and require consent confirmation. Coach approval and copying to the public bucket are documented.
- Public gallery module loads only approved image metadata when Supabase is configured.
- Existing Patriots design, page structure, static roster views, and manual wrestling-results workflow retained. No live wrestling feed added.
- Service worker cache advanced to v102.

## Verified

- `npm run test:all`
- `node --check assets/js/patriots-gallery.js`
- `node --check assets/js/patriots-turnstile.js`
- HTML parse of `index.html` and `family-photos.html`
- Legacy JSON syntax validation

## Required owner configuration before production

- Create Supabase project and apply `supabase/migrations/0001_patriots_platform.sql`.
- Fill browser-safe URL and publishable key in `backend-config.js`.
- Add server-only Supabase secret, Resend settings, coach notification email, and Turnstile secret to Netlify environment variables.
- Set the Turnstile public site key in `backend-config.js`.
- Configure Supabase Auth site/redirect URLs and SMTP.
- Assign the first trusted admin role manually in Supabase SQL Editor.
- Run `node scripts/import-legacy-to-supabase.mjs` from this project directory in a private terminal.
- Coach-review historical bout data before it becomes publicly visible.

## Not represented as complete

The cloud services cannot be connected or tested without the user's Supabase and Resend credentials. The existing wrestler profiles, leaderboards, and stats still render from the static site dataset; the normalized database import is staged behind RLS until the owner has verified the migrated rows and a view-by-view cutover is performed. Coach announcement composer, email delivery/bounce logging, and fully in-site photo approval controls are future enhancements; the initial coach approval flow uses Supabase Dashboard as documented.
