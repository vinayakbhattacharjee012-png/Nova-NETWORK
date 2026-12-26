-- NOVA NETWORK Gaming & Esports Foundation
-- Additive and idempotent: preserves all existing directory, user and OAuth data.
create extension if not exists "pgcrypto";

create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  description text not null default '',
  cover_image_url text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.divisions (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games(id) on delete restrict,
  slug text not null unique,
  name text not null,
  focus text not null default 'Community',
  description text not null default '',
  recruitment_open boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references public.divisions(id) on delete cascade,
  name text not null,
  slug text not null unique,
  description text not null default '',
  logo_url text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  display_name text not null,
  player_role text not null default 'Player',
  joined_at timestamptz not null default now(),
  unique (team_id, display_name)
);

create table if not exists public.tournaments (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references public.divisions(id) on delete cascade,
  title text not null,
  slug text not null unique,
  description text not null default '',
  format text not null default 'Single elimination',
  status text not null default 'draft' check (status in ('draft','registration','upcoming','ongoing','completed','cancelled')),
  registration_opens_at timestamptz,
  registration_closes_at timestamptz,
  starts_at timestamptz,
  max_participants integer check (max_participants is null or max_participants > 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tournament_entries (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  team_id uuid references public.teams(id) on delete set null,
  participant_name text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','withdrawn')),
  created_at timestamptz not null default now(),
  check (user_id is not null or team_id is not null or length(trim(participant_name)) > 0)
);

create table if not exists public.tournament_matches (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete cascade,
  round_name text not null,
  match_number integer not null check (match_number > 0),
  participant_one text,
  participant_two text,
  score_one integer check (score_one is null or score_one >= 0),
  score_two integer check (score_two is null or score_two >= 0),
  scheduled_at timestamptz,
  status text not null default 'scheduled' check (status in ('scheduled','live','completed')),
  created_at timestamptz not null default now(),
  unique (tournament_id, round_name, match_number)
);

create table if not exists public.gaming_events (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references public.divisions(id) on delete cascade,
  title text not null,
  description text not null default '',
  starts_at timestamptz,
  location text not null default 'Online',
  status text not null default 'draft' check (status in ('draft','published','cancelled','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.division_announcements (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references public.divisions(id) on delete cascade,
  title text not null,
  body text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Seed the launch division without overwriting administrator edits.
insert into public.games (slug, name, tagline, description, status, sort_order)
values (
  'blox-fruits',
  'Blox Fruits',
  'Competitive play and community, powered by NOVA.',
  'NOVA Blox Fruits is the launch division for organized community activities, teams and future tournaments.',
  'published',
  1
)
on conflict (slug) do nothing;

insert into public.divisions (game_id, slug, name, focus, description, recruitment_open, status)
select g.id, 'blox-fruits', 'NOVA Blox Fruits', 'Competitive + Community',
  'An international Blox Fruits community focused on team organization, fair competition, events and player development.',
  false, 'published'
from public.games g
where g.slug = 'blox-fruits'
on conflict (slug) do nothing;

create index if not exists divisions_game_id_idx on public.divisions(game_id);
create index if not exists teams_division_id_idx on public.teams(division_id);
create index if not exists team_members_team_id_idx on public.team_members(team_id);
create index if not exists tournaments_division_status_idx on public.tournaments(division_id, status);
create index if not exists tournament_entries_tournament_idx on public.tournament_entries(tournament_id, status);
create index if not exists tournament_matches_tournament_idx on public.tournament_matches(tournament_id, status);
create index if not exists gaming_events_division_start_idx on public.gaming_events(division_id, starts_at);

-- Public visitors can read published content only. Writes remain server/admin controlled.
alter table public.games enable row level security;
alter table public.divisions enable row level security;
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.tournaments enable row level security;
alter table public.tournament_entries enable row level security;
alter table public.tournament_matches enable row level security;
alter table public.gaming_events enable row level security;
alter table public.division_announcements enable row level security;

drop policy if exists "Public can read published games" on public.games;
create policy "Public can read published games" on public.games for select using (status = 'published');
drop policy if exists "Public can read published divisions" on public.divisions;
create policy "Public can read published divisions" on public.divisions for select using (status = 'published');
drop policy if exists "Public can read published teams" on public.teams;
create policy "Public can read published teams" on public.teams for select using (
  status = 'published' and exists (
    select 1 from public.divisions d where d.id = division_id and d.status = 'published'
  )
);
drop policy if exists "Public can read members of published teams" on public.team_members;
create policy "Public can read members of published teams" on public.team_members for select using (
  exists (select 1 from public.teams t where t.id = team_id and t.status = 'published')
);
drop policy if exists "Public can read visible tournaments" on public.tournaments;
create policy "Public can read visible tournaments" on public.tournaments for select using (
  status in ('registration','upcoming','ongoing','completed') and exists (
    select 1 from public.divisions d where d.id = division_id and d.status = 'published'
  )
);
drop policy if exists "Public can read approved tournament entries" on public.tournament_entries;
create policy "Public can read approved tournament entries" on public.tournament_entries for select using (
  status = 'approved' and exists (
    select 1 from public.tournaments t where t.id = tournament_id
      and t.status in ('registration','upcoming','ongoing','completed')
  )
);
drop policy if exists "Public can read visible matches" on public.tournament_matches;
create policy "Public can read visible matches" on public.tournament_matches for select using (
  exists (select 1 from public.tournaments t where t.id = tournament_id
    and t.status in ('upcoming','ongoing','completed'))
);
drop policy if exists "Public can read published gaming events" on public.gaming_events;
create policy "Public can read published gaming events" on public.gaming_events for select using (status in ('published','completed'));
drop policy if exists "Public can read published division announcements" on public.division_announcements;
create policy "Public can read published division announcements" on public.division_announcements for select using (
  is_published and exists (
    select 1 from public.divisions d where d.id = division_id and d.status = 'published'
  )
);
