# Schenectady Patriots v5.0 — Supabase setup

This upgrade keeps the existing static Patriots website and adds a Supabase-backed foundation for historical records, youth registration, family photo submissions, and youth email subscriptions. **The cloud features are not active until you create the Supabase project and add the keys in Netlify. The public wrestler profile and stats renderers still use the existing static dataset in this release; the new database import is staged behind RLS until the coach verifies it and the site view-by-view cutover is completed.** No credentials are included in this ZIP.

## 1. Create the Supabase project

1. Create a project at https://supabase.com/dashboard.
2. Choose a strong database password and keep it in a password manager.
3. In Project Settings → API, copy the Project URL and the **publishable** key (`sb_publishable_...`).
4. Never put a secret/service-role key in `backend-config.js`, HTML, JavaScript, or GitHub.

## 2. Apply the schema

1. Open SQL Editor in Supabase.
2. Open `supabase/migrations/0001_patriots_platform.sql` from this package.
3. Paste the entire file into a new query and run it.
4. Confirm the tables and storage buckets were created.
5. In Authentication → URL Configuration, set the Site URL to your production website and add the Netlify preview and `/family-photos.html` redirect URLs.
6. Enable email OTP/magic-link authentication. Configure a real SMTP provider before relying on production sign-in emails.

The migration enables RLS. Public visitors can read the public wrestling archive and approved gallery metadata. Anonymous visitors submit youth registrations only through the Netlify server function; the database denies direct anonymous table inserts and all public reads of registration records. Parents must sign in before submitting photos; uploads go to a private pending bucket. Only approved images should be copied by staff to the public `patriots-gallery` bucket.

## 3. Set browser-safe configuration

Edit `backend-config.js` and fill in only:

```js
window.PATRIOTS_BACKEND_CONFIG = {
  url: 'https://YOUR_PROJECT.supabase.co',
  publishableKey: 'sb_publishable_...'
};
```

The publishable key is intended for browser use. RLS is mandatory. Never add `SUPABASE_SERVICE_ROLE_KEY` here.

## 4. Configure Netlify environment variables

In Netlify → Site configuration → Environment variables, add:

- `SUPABASE_URL` — project URL
- `SUPABASE_SERVICE_ROLE_KEY` — secret server-side key (or current Supabase secret key)
- `COACH_NOTIFICATION_EMAIL` — address that receives new youth registrations
- `RESEND_API_KEY` — optional until email delivery is enabled
- `RESEND_FROM_EMAIL` — verified sender, e.g. `Schenectady Patriots <updates@your-verified-domain>`
- `TURNSTILE_SECRET_KEY` — anti-bot secret; set the matching public `turnstileSiteKey` in `backend-config.js` before production public registration

Set these for Production and Deploy Previews as appropriate. Do not commit values to Git.

## 5. Youth registration

The existing youth form now posts to `/.netlify/functions/youth-registration`. The function saves the registration as `pending`; if Resend is configured it emails the coach and, when the guardian contact contains an email address, sends a receipt stating that the application is pending (not accepted). Medical notes are deliberately not transmitted or stored by this integration. The legacy mail-to-coach summary remains as a fallback if the backend is not configured.

Before production, configure Cloudflare Turnstile and add server-side token verification to the function, plus an appropriate rate limit/WAF rule. A public form backed by a privileged server key must be protected against spam and abuse.

## 6. Parent photo submissions

Parents visit `/family-photos.html`, request a one-time email sign-in link, then upload images. The authenticated user's ID scopes their private pending upload folder. The parent confirms they have permission to submit the photos. A coach reviews each submission. Do not publish photos of minors without the appropriate parent/guardian permission and any district-required release.

Coach approval workflow (initial release):

1. In Supabase Table Editor, review `photo_assets` rows with `status = pending`.
2. In Storage, copy the image from `patriots-gallery-pending/<user-id>/...` into `patriots-gallery/approved/...`.
3. Update the metadata row: `storage_bucket='patriots-gallery'`, `storage_path='approved/...'`, `public_url` to the public object URL, `status='approved'`, and `reviewed_at=now()`.
4. The public gallery reads only rows marked approved.

Assign `coach` or `admin` to the trusted account's `user_profiles.role` using the Supabase SQL editor after that person has signed in once. Find the user UUID in Authentication → Users, then run:

```sql
insert into public.user_profiles (user_id, display_name, role)
values ('AUTH_USER_UUID', 'Coach Name', 'admin')
on conflict (user_id) do update set role = excluded.role;
```

Use `coach` for coaches and reserve `admin` for the program owner. Do not permit a user to assign their own role. The current role table is deliberately staff-managed.

## 7. Import the historical JSON snapshots

Run this one-time import only after the schema is applied. From the `patriots_audit` project directory, set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in your private terminal environment, then run:

```bash
node scripts/import-legacy-to-supabase.mjs
```

The script imports current roster identities and season summaries, preserves all three JSON files in `import_batches`, imports career bout rows with unknown dates left null and unknown methods left `UNK`, and imports tournament team scores as team summaries. It marks current roster rows source-verified from the supplied snapshot, while historical career summaries and individual bout rows remain unverified. Unverified matches and season summaries are hidden from public reads by RLS until coach reconciliation. Tournament styles/periods remain `unknown` rather than guessed. Keep the original JSON files as a backup.

## 8. Notifications

The `notification-signup` function sends a double-opt-in confirmation email. The `notification-confirm` function confirms the token. New youth registrations can trigger a coach notice and a parent receipt once Resend is configured. This package does not yet provide a full coach announcement composer or scheduled bulk-mail campaign. Do not send bulk messages until opt-in, unsubscribe handling, bounce handling, and recipient permissions have been tested. The confirmation email includes a one-click unsubscribe link handled by `notification-unsubscribe`. A delivery/bounce event log and coach announcement composer remain future work before broad campaign use.

## 9. Deploy safely

1. Keep the current production site untouched.
2. Push this package to a separate Git branch and create a Netlify Deploy Preview.
3. Add environment variables to the preview context.
4. Test registration, staff-only record access, parent OTP, pending photo upload, coach review, approved gallery display, and email delivery.
5. Confirm anonymous users cannot select youth registrations, pending photos, or subscription addresses.
6. Only then merge/deploy to production.

## Security notes

- RLS is enabled for all application tables in the migration.
- The Supabase publishable key is public; the server secret key is not.
- Pending photo storage is private; approved photos are moved to the public bucket only after review.
- Youth registration is sensitive data about minors. Limit staff access, collect only what the program needs, define retention/deletion rules, and obtain required school/district forms separately.
- Database backups do not necessarily include Storage objects; maintain a separate photo backup/export plan.
- This migration is a starting foundation. Have the district/program's authorized administrator review privacy, consent, retention, and applicable child-privacy requirements before production use.
