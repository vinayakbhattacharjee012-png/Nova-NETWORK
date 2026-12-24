-- Discord-managed server ownership cache populated during OAuth sign-in.
-- Run once in the Supabase SQL editor before enabling Discord server selection.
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
alter table public.user_discord_guilds enable row level security;
-- No client policies: access is server-side only through the service-role client.
