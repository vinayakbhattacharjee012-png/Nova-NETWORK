-- ==============================================================================
-- NOVA NETWORK — Safe, Idempotent Signup & Users Schema Repair Migration
-- Date: 2026-12-25
--
-- Non-destructive: NEVER drops tables, NEVER truncates or deletes existing users.
-- Safe to run multiple times in the Supabase SQL Editor.
-- ==============================================================================

create extension if not exists "pgcrypto";

-- 1. Ensure user_role enum exists
do $$ begin
  create type public.user_role as enum ('user', 'moderator', 'admin');
exception when duplicate_object then null; end $$;

-- 2. Ensure public.users exists with compatible UUID PK and defaults
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  discord_id text not null unique,
  username text not null,
  global_name text,
  avatar_url text,
  email text,
  bio text check (char_length(bio) <= 500),
  website text,
  role public.user_role not null default 'user',
  is_banned boolean not null default false,
  ban_reason text,
  email_notifications boolean not null default true,
  last_login_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Repair any missing columns on an existing public.users table
alter table public.users add column if not exists global_name text;
alter table public.users add column if not exists avatar_url text;
alter table public.users add column if not exists email text;
alter table public.users add column if not exists bio text;
alter table public.users add column if not exists website text;
alter table public.users add column if not exists role public.user_role not null default 'user';
alter table public.users add column if not exists is_banned boolean not null default false;
alter table public.users add column if not exists ban_reason text;
alter table public.users add column if not exists email_notifications boolean not null default true;
alter table public.users add column if not exists last_login_at timestamptz not null default now();
alter table public.users add column if not exists created_at timestamptz not null default now();
alter table public.users add column if not exists updated_at timestamptz not null default now();

-- 4. Ensure unique index on discord_id (safe when existing rows are unique)
create unique index if not exists idx_users_discord_id_unique on public.users(discord_id);
create index if not exists idx_users_role on public.users(role);

-- 5. Ensure updated_at trigger function and trigger exist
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

-- 6. Ensure public.user_discord_guilds exists (used by OAuth callback guild cache)
create table if not exists public.user_discord_guilds (
  user_id uuid not null references public.users(id) on delete cascade,
  discord_guild_id text not null,
  name text not null,
  icon text,
  can_manage boolean not null default false,
  refreshed_at timestamptz not null default now(),
  primary key (user_id, discord_guild_id)
);

create index if not exists user_discord_guilds_manage_idx
  on public.user_discord_guilds(user_id, can_manage);

-- 7. Enforce Row Level Security (server-side service_role handles verified access)
alter table public.users enable row level security;
alter table public.user_discord_guilds enable row level security;

drop policy if exists "No direct public read users" on public.users;
create policy "No direct public read users" on public.users for select using (false);
