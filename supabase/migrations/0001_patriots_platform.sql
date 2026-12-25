-- Schenectady Patriots platform foundation. Apply in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'family' check (role in ('family','coach','admin')),
  created_at timestamptz not null default now()
);

create or replace function public.current_app_role() returns text
language sql stable security definer set search_path = public
as $$ select coalesce((select role from public.user_profiles where user_id = auth.uid()), 'family') $$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public
as $$ select public.current_app_role() in ('coach','admin') $$;

create table if not exists public.seasons (
  id uuid primary key default gen_random_uuid(),
  label text not null unique,
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now()
);
create table if not exists public.wrestlers (
  id uuid primary key default gen_random_uuid(),
  legacy_key text unique,
  full_name text not null,
  division text not null check (division in ('boys','girls','youth','alumni','unknown')),
  active boolean not null default true,
  graduation_year integer,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.roster_assignments (
  id uuid primary key default gen_random_uuid(),
  wrestler_id uuid not null references public.wrestlers(id) on delete cascade,
  season_id uuid not null references public.seasons(id),
  team_level text not null check (team_level in ('varsity','jv','girls_coop','youth','alumni','other')),
  weight_class text,
  record_wins integer check (record_wins >= 0),
  record_losses integer check (record_losses >= 0),
  source_url text,
  verified_at timestamptz,
  verification_status text not null default 'unverified' check (verification_status in ('unverified','coach_verified','source_verified','needs_review')),
  unique(wrestler_id, season_id, team_level)
);
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  legacy_key text unique,
  name text not null,
  event_date date,
  season_id uuid references public.seasons(id),
  division text check (division in ('boys','girls','youth','jv','unknown')),
  competition_period text check (competition_period in ('inseason','offseason','unknown')),
  style text check (style in ('folkstyle','freestyle','greco','unknown')),
  source_name text,
  source_url text,
  verification_status text not null default 'unverified' check (verification_status in ('unverified','coach_verified','source_verified','needs_review')),
  created_at timestamptz not null default now()
);
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  legacy_key text unique,
  event_id uuid references public.events(id) on delete set null,
  wrestler_id uuid references public.wrestlers(id) on delete set null,
  opponent_name text,
  bout_date date,
  result text check (result in ('W','L','D','UNK')),
  method text check (method in ('PIN','TF','MD','DEC','FOR','DQ','INJ','UNK')),
  score text,
  weight_class text,
  source_url text,
  verification_status text not null default 'unverified' check (verification_status in ('unverified','coach_verified','source_verified','needs_review')),
  created_at timestamptz not null default now()
);
create table if not exists public.placements (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  wrestler_id uuid references public.wrestlers(id) on delete set null,
  placement integer check (placement > 0),
  points numeric(7,2),
  weight_class text,
  source_url text,
  verification_status text not null default 'unverified'
);
create table if not exists public.event_team_summaries (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  team_name text not null default 'Schenectady',
  team_place integer,
  team_points numeric(7,2),
  first_places integer,
  second_places integer,
  third_places integer,
  fourth_places integer,
  source_url text,
  verification_status text not null default 'source_verified',
  unique(event_id, team_name)
);
create table if not exists public.data_sources (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  source_url text,
  last_checked_at timestamptz,
  status text not null default 'unknown',
  notes text
);
create table if not exists public.import_batches (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  source_snapshot jsonb not null,
  imported_by uuid references auth.users(id),
  imported_at timestamptz not null default now(),
  status text not null default 'staged' check (status in ('staged','reviewed','committed','rejected')),
  notes text
);

-- Youth-only registration. Keep health/medical details out of this general table.
create table if not exists public.youth_registrations (
  id uuid primary key default gen_random_uuid(),
  athlete_name text not null,
  grade text not null check (grade in ('1st','2nd','3rd','4th','5th','6th')),
  school text not null,
  experience text,
  guardian_name text not null,
  guardian_contact text not null,
  emergency_contact text not null,
  participation_acknowledged boolean not null default false,
  photo_permission text not null default 'not_selected' check (photo_permission in ('yes','no','not_selected')),
  status text not null default 'pending' check (status in ('pending','approved','waitlisted','declined')),
  season_label text not null default '2026-27',
  created_at timestamptz not null default now()
);

create table if not exists public.photo_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('boys-varsity','boys-jv','girls','youth','offseason','team-events','alumni')),
  event_date date,
  description text,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create table if not exists public.photo_assets (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references public.photo_albums(id) on delete set null,
  uploader_id uuid references auth.users(id),
  storage_bucket text not null default 'patriots-gallery-pending',
  storage_path text not null,
  caption text,
  category text not null default 'team-events' check (category in ('boys-varsity','boys-jv','girls','youth','offseason','team-events','alumni')),
  consent_confirmed boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  public_url text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique(storage_bucket, storage_path)
);
create table if not exists public.notification_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  youth boolean not null default true,
  consented_at timestamptz not null default now(),
  confirmed_at timestamptz,
  confirmation_token text not null unique default encode(gen_random_bytes(24),'hex'),
  unsubscribe_token text not null unique default encode(gen_random_bytes(24),'hex'),
  unsubscribed_at timestamptz,
  unique(email)
);
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  audience text not null default 'youth' check (audience in ('youth','all')),
  published boolean not null default false,
  published_at timestamptz,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- RLS: default deny. Public may only create a youth registration; no public reads.
do $$ declare t text; begin
  foreach t in array array['user_profiles','seasons','wrestlers','roster_assignments','events','matches','placements','event_team_summaries','data_sources','import_batches','youth_registrations','photo_albums','photo_assets','notification_subscriptions','announcements'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

create policy "profiles self read" on public.user_profiles for select to authenticated using (user_id = auth.uid() or public.is_staff());
create policy "staff manage profiles" on public.user_profiles for all to authenticated using (public.current_app_role() = 'admin') with check (public.current_app_role() = 'admin');

-- Public read-only wrestling archive; only staff can write.
create policy "public read seasons" on public.seasons for select to anon, authenticated using (true);
create policy "public read wrestlers" on public.wrestlers for select to anon, authenticated using (true);
create policy "public read roster" on public.roster_assignments for select to anon, authenticated using (verification_status in ('coach_verified','source_verified'));
create policy "public read events" on public.events for select to anon, authenticated using (true);
create policy "public read matches" on public.matches for select to anon, authenticated using (verification_status in ('coach_verified','source_verified'));
create policy "public read placements" on public.placements for select to anon, authenticated using (true);
create policy "public read event summaries" on public.event_team_summaries for select to anon, authenticated using (true);
create policy "staff manage archive" on public.seasons for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage wrestlers" on public.wrestlers for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage roster" on public.roster_assignments for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage events" on public.events for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage matches" on public.matches for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage placements" on public.placements for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage event summaries" on public.event_team_summaries for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage provenance" on public.data_sources for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff manage imports" on public.import_batches for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "staff read youth registrations" on public.youth_registrations for select to authenticated using (public.is_staff());
create policy "staff update youth registrations" on public.youth_registrations for update to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "public read published albums" on public.photo_albums for select to anon, authenticated using (published = true);
create policy "staff manage albums" on public.photo_albums for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "public read approved photo metadata" on public.photo_assets for select to anon, authenticated using (status = 'approved');
create policy "uploader read own photo submissions" on public.photo_assets for select to authenticated using (uploader_id = auth.uid() or public.is_staff());
create policy "family submit photo metadata" on public.photo_assets for insert to authenticated with check (uploader_id = auth.uid() and status = 'pending' and consent_confirmed = true and storage_bucket = 'patriots-gallery-pending');
create policy "staff review photos" on public.photo_assets for update to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "staff read notification subscriptions" on public.notification_subscriptions for select to authenticated using (public.is_staff());
create policy "staff manage notification subscriptions" on public.notification_subscriptions for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "public read published announcements" on public.announcements for select to anon, authenticated using (published = true);
create policy "staff manage announcements" on public.announcements for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Storage: pending uploads are private; only approved files are copied into public bucket by staff.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('patriots-gallery-pending','patriots-gallery-pending',false,10485760,array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('patriots-gallery','patriots-gallery',true,10485760,array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do nothing;
create policy "families upload pending photos to own folder" on storage.objects for insert to authenticated with check (bucket_id = 'patriots-gallery-pending' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "families read own pending photos" on storage.objects for select to authenticated using (bucket_id = 'patriots-gallery-pending' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "staff review pending photos" on storage.objects for select to authenticated using (bucket_id = 'patriots-gallery-pending' and public.is_staff());
create policy "staff manage all gallery files" on storage.objects for all to authenticated using (public.is_staff() and bucket_id in ('patriots-gallery','patriots-gallery-pending')) with check (public.is_staff() and bucket_id in ('patriots-gallery','patriots-gallery-pending'));

create index if not exists matches_wrestler_date_idx on public.matches(wrestler_id, bout_date desc);
create index if not exists events_date_idx on public.events(event_date desc);
create index if not exists youth_reg_status_idx on public.youth_registrations(status, created_at desc);
create index if not exists photo_status_idx on public.photo_assets(status, created_at desc);

-- IMPORTANT: Assign coach/admin roles only from the Supabase Dashboard or trusted server.
-- Never let users set their own role via user-editable metadata.
