-- ==============================================================================
-- NOVA NETWORK — Supabase PostgreSQL Schema
-- Complete relational schema with Row Level Security (RLS), indexes, and triggers
-- ==============================================================================

-- Enable required extensions
create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

-- ==============================================================================
-- ENUMS
-- ==============================================================================
do $$ begin
  create type user_role as enum ('user', 'moderator', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type listing_status as enum ('pending', 'approved', 'rejected', 'suspended');
exception when duplicate_object then null; end $$;

do $$ begin
  create type listing_type as enum ('server', 'bot');
exception when duplicate_object then null; end $$;

do $$ begin
  create type report_status as enum ('open', 'reviewing', 'resolved', 'dismissed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type announcement_severity as enum ('info', 'feature', 'warning');
exception when duplicate_object then null; end $$;

-- ==============================================================================
-- TABLES
-- ==============================================================================

-- 1. users
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  discord_id text not null unique,
  username text not null,
  global_name text,
  avatar_url text,
  email text,
  bio text check (char_length(bio) <= 500),
  website text,
  role user_role not null default 'user',
  is_banned boolean not null default false,
  ban_reason text,
  email_notifications boolean not null default true,
  last_login_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text not null default '',
  icon text not null default 'compass',
  kind text not null default 'both' check (kind in ('server', 'bot', 'both')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. servers
create table if not exists public.servers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  guild_id text unique,
  name text not null check (char_length(name) between 2 and 100),
  short_description text not null check (char_length(short_description) between 10 and 200),
  description text not null check (char_length(description) between 20 and 5000),
  icon_url text,
  banner_url text,
  invite_url text not null,
  website_url text,
  category_id uuid references public.categories(id) on delete set null,
  tags text[] not null default '{}',
  member_count integer not null default 0 check (member_count >= 0),
  online_count integer not null default 0 check (online_count >= 0),
  owner_id uuid not null references public.users(id) on delete cascade,
  status listing_status not null default 'pending',
  is_verified boolean not null default false,
  is_featured boolean not null default false,
  upvote_count integer not null default 0 check (upvote_count >= 0),
  view_count integer not null default 0 check (view_count >= 0),
  invite_click_count integer not null default 0 check (invite_click_count >= 0),
  review_count integer not null default 0 check (review_count >= 0),
  rating_avg numeric(3, 2) not null default 0.00 check (rating_avg >= 0 and rating_avg <= 5),
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. bots
create table if not exists public.bots (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  discord_bot_id text not null unique check (discord_bot_id ~ '^[0-9]{17,20}$'),
  name text not null check (char_length(name) between 2 and 100),
  short_description text not null check (char_length(short_description) between 10 and 200),
  description text not null check (char_length(description) between 20 and 5000),
  avatar_url text,
  banner_url text,
  invite_url text not null,
  website_url text,
  support_server_url text,
  github_url text,
  prefix text check (char_length(prefix) <= 20),
  category_id uuid references public.categories(id) on delete set null,
  tags text[] not null default '{}',
  features text[] not null default '{}',
  commands text[] not null default '{}',
  server_count integer not null default 0 check (server_count >= 0),
  owner_id uuid not null references public.users(id) on delete cascade,
  status listing_status not null default 'pending',
  is_verified boolean not null default false,
  is_featured boolean not null default false,
  upvote_count integer not null default 0 check (upvote_count >= 0),
  view_count integer not null default 0 check (view_count >= 0),
  invite_click_count integer not null default 0 check (invite_click_count >= 0),
  review_count integer not null default 0 check (review_count >= 0),
  rating_avg numeric(3, 2) not null default 0.00 check (rating_avg >= 0 and rating_avg <= 5),
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  listing_type listing_type not null,
  listing_id uuid not null,
  user_id uuid not null references public.users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  title text check (char_length(title) <= 120),
  content text not null check (char_length(content) between 10 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (listing_type, listing_id, user_id)
);

-- 6. votes (supports 12-hour cooldown per user per listing)
create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  listing_type listing_type not null,
  listing_id uuid not null,
  user_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 7. reports
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  listing_type listing_type not null,
  listing_id uuid not null,
  reporter_id uuid references public.users(id) on delete set null,
  reason text not null check (char_length(reason) between 3 and 120),
  details text check (char_length(details) <= 2000),
  status report_status not null default 'open',
  resolution_note text,
  resolved_by uuid references public.users(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

-- 8. notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null check (char_length(title) <= 160),
  message text not null check (char_length(message) <= 1000),
  kind text not null default 'info' check (kind in ('info', 'success', 'warning', 'danger')),
  link_url text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 9. admin_logs (immutable audit log)
create table if not exists public.admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.users(id) on delete set null,
  action text not null,
  target_type text not null,
  target_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 10. listing_analytics (daily rollups per listing)
create table if not exists public.listing_analytics (
  id uuid primary key default gen_random_uuid(),
  listing_type listing_type not null,
  listing_id uuid not null,
  date date not null default current_date,
  views integer not null default 0,
  invite_clicks integer not null default 0,
  upvotes integer not null default 0,
  unique (listing_type, listing_id, date)
);

-- 11. announcements
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) <= 140),
  message text not null check (char_length(message) <= 500),
  severity announcement_severity not null default 'info',
  link_url text,
  is_active boolean not null default true,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 12. contact_messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  topic text not null check (char_length(topic) <= 120),
  message text not null check (char_length(message) between 15 and 3000),
  user_id uuid references public.users(id) on delete set null,
  status text not null default 'open' check (status in ('open', 'answered', 'closed')),
  created_at timestamptz not null default now()
);

-- ==============================================================================
-- INDEXES
-- ==============================================================================
create index if not exists idx_users_discord_id on public.users(discord_id);
create index if not exists idx_users_role on public.users(role);

create index if not exists idx_servers_status on public.servers(status);
create index if not exists idx_servers_category on public.servers(category_id);
create index if not exists idx_servers_owner on public.servers(owner_id);
create index if not exists idx_servers_upvotes on public.servers(upvote_count desc);
create index if not exists idx_servers_members on public.servers(member_count desc);
create index if not exists idx_servers_created on public.servers(created_at desc);
create index if not exists idx_servers_tags on public.servers using gin(tags);
create index if not exists idx_servers_name_trgm on public.servers using gin(name gin_trgm_ops);

create index if not exists idx_bots_status on public.bots(status);
create index if not exists idx_bots_category on public.bots(category_id);
create index if not exists idx_bots_owner on public.bots(owner_id);
create index if not exists idx_bots_upvotes on public.bots(upvote_count desc);
create index if not exists idx_bots_created on public.bots(created_at desc);
create index if not exists idx_bots_tags on public.bots using gin(tags);
create index if not exists idx_bots_features on public.bots using gin(features);
create index if not exists idx_bots_name_trgm on public.bots using gin(name gin_trgm_ops);

create index if not exists idx_reviews_listing on public.reviews(listing_type, listing_id, created_at desc);
create index if not exists idx_votes_lookup on public.votes(listing_type, listing_id, user_id, created_at desc);
create index if not exists idx_reports_status on public.reports(status, created_at desc);
create index if not exists idx_notifications_user on public.notifications(user_id, is_read, created_at desc);
create index if not exists idx_admin_logs_created on public.admin_logs(created_at desc);
create index if not exists idx_analytics_lookup on public.listing_analytics(listing_type, listing_id, date desc);

-- ==============================================================================
-- TRIGGERS
-- ==============================================================================
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at before update on public.users
  for each row execute function public.set_updated_at();

drop trigger if exists trg_servers_updated_at on public.servers;
create trigger trg_servers_updated_at before update on public.servers
  for each row execute function public.set_updated_at();

drop trigger if exists trg_bots_updated_at on public.bots;
create trigger trg_bots_updated_at before update on public.bots
  for each row execute function public.set_updated_at();

drop trigger if exists trg_reviews_updated_at on public.reviews;
create trigger trg_reviews_updated_at before update on public.reviews
  for each row execute function public.set_updated_at();

drop trigger if exists trg_announcements_updated_at on public.announcements;
create trigger trg_announcements_updated_at before update on public.announcements
  for each row execute function public.set_updated_at();

-- Recalculate rating_avg and review_count whenever reviews change
create or replace function public.refresh_listing_rating()
returns trigger language plpgsql security definer as $$
declare
  v_type listing_type := coalesce(new.listing_type, old.listing_type);
  v_id uuid := coalesce(new.listing_id, old.listing_id);
  v_count integer;
  v_avg numeric(3, 2);
begin
  select count(*), coalesce(round(avg(rating)::numeric, 2), 0.00)
  into v_count, v_avg
  from public.reviews
  where listing_type = v_type and listing_id = v_id;

  if v_type = 'server' then
    update public.servers set review_count = v_count, rating_avg = v_avg where id = v_id;
  else
    update public.bots set review_count = v_count, rating_avg = v_avg where id = v_id;
  end if;
  return null;
end;
$$;

drop trigger if exists trg_reviews_refresh_rating on public.reviews;
create trigger trg_reviews_refresh_rating
  after insert or update or delete on public.reviews
  for each row execute function public.refresh_listing_rating();

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- NOTE: Server-side Next.js API routes use the service_role key for privileged
-- verified actions after checking our signed Discord OAuth2 session cookie and
-- DB role. Direct anon/authenticated browser access is tightly locked down below.
-- ==============================================================================
alter table public.users enable row level security;
alter table public.categories enable row level security;
alter table public.servers enable row level security;
alter table public.bots enable row level security;
alter table public.reviews enable row level security;
alter table public.votes enable row level security;
alter table public.reports enable row level security;
alter table public.notifications enable row level security;
alter table public.admin_logs enable row level security;
alter table public.listing_analytics enable row level security;
alter table public.announcements enable row level security;
alter table public.contact_messages enable row level security;

-- Public read access to safe discovery data
drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories" on public.categories for select using (true);

drop policy if exists "Public can read approved servers" on public.servers;
create policy "Public can read approved servers" on public.servers
  for select using (status = 'approved');

drop policy if exists "Public can read approved bots" on public.bots;
create policy "Public can read approved bots" on public.bots
  for select using (status = 'approved');

drop policy if exists "Public can read reviews" on public.reviews;
create policy "Public can read reviews" on public.reviews for select using (true);

drop policy if exists "Public can read active announcements" on public.announcements;
create policy "Public can read active announcements" on public.announcements
  for select using (is_active = true);

-- Strictly deny direct public mutation on sensitive tables (server API routes enforce auth/RBAC)
drop policy if exists "No direct public read users" on public.users;
create policy "No direct public read users" on public.users for select using (false);

drop policy if exists "No direct public read votes" on public.votes;
create policy "No direct public read votes" on public.votes for select using (false);

drop policy if exists "No direct public read reports" on public.reports;
create policy "No direct public read reports" on public.reports for select using (false);

drop policy if exists "No direct public read notifications" on public.notifications;
create policy "No direct public read notifications" on public.notifications for select using (false);

drop policy if exists "No direct public read admin_logs" on public.admin_logs;
create policy "No direct public read admin_logs" on public.admin_logs for select using (false);

drop policy if exists "No direct public read analytics" on public.listing_analytics;
create policy "No direct public read analytics" on public.listing_analytics for select using (false);

drop policy if exists "No direct public read contact_messages" on public.contact_messages;
create policy "No direct public read contact_messages" on public.contact_messages for select using (false);
