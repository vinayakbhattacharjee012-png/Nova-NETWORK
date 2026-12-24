import React from 'react';
import Link from 'next/link';
import { ArrowUp, BadgeCheck, Bot, Server, Star, Trophy } from 'lucide-react';
import { getBots, getServers } from '@/lib/supabase/queries';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatNumber, getInitials } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Leaderboard' };

export default async function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const sp = await searchParams;
  const activeTab = sp.tab === 'bots' ? 'bots' : 'servers';

  const [servers, bots] = await Promise.all([
    getServers({ sort: 'trending', pageSize: 25 }),
    getBots({ sort: 'trending', pageSize: 25 }),
  ]);

  const rows = activeTab === 'servers' ? servers.items : bots.items;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <Trophy className="h-3.5 w-3.5" />
            Rankings
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Community Leaderboard
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Top approved {activeTab} ranked by verified community upvotes.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-surface-border bg-navy-900/90 p-1">
          <Link
            href="/leaderboard?tab=servers"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'servers'
                ? 'bg-gradient-to-r from-nova-purple to-nova-blue text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Server className="h-3.5 w-3.5" />
            Servers
          </Link>
          <Link
            href="/leaderboard?tab=bots"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'bots'
                ? 'bg-gradient-to-r from-nova-purple to-nova-blue text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bot className="h-3.5 w-3.5" />
            Bots
          </Link>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={<Trophy className="h-6 w-6" />}
          title="No rankings yet"
          description={`Once ${activeTab} are approved and receive upvotes, the live leaderboard will automatically update here.`}
          actionLabel={activeTab === 'servers' ? 'Submit a Server' : 'Submit a Bot'}
          actionHref={activeTab === 'servers' ? '/submit/server' : '/submit/bot'}
        />
      ) : (
        <div className="nova-panel overflow-hidden">
          <div className="divide-y divide-surface-border/70">
            {rows.map((item, idx) => {
              const rank = idx + 1;
              const href = activeTab === 'servers' ? `/servers/${item.slug}` : `/bots/${item.slug}`;
              const avatar =
                activeTab === 'servers'
                  ? (item as (typeof servers.items)[number]).icon_url
                  : (item as (typeof bots.items)[number]).avatar_url;

              return (
                <Link
                  key={item.id}
                  href={href}
                  className="flex items-center gap-4 px-5 py-4 transition hover:bg-navy-850/70"
                >
                  <span
                    className={`w-8 text-center font-display text-lg font-bold ${
                      rank === 1
                        ? 'text-amber-400'
                        : rank === 2
                          ? 'text-slate-300'
                          : rank === 3
                            ? 'text-orange-400'
                            : 'text-slate-500'
                    }`}
                  >
                    #{rank}
                  </span>

                  {avatar ? (
                    <img
                      src={avatar}
                      alt={item.name}
                      className="h-10 w-10 rounded-xl border border-surface-border object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-nova-purple/30 bg-nova-purple/15 font-display text-xs font-bold text-white">
                      {getInitials(item.name)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                      {item.is_verified && <BadgeCheck className="h-4 w-4 text-nova-blue" />}
                    </div>
                    <p className="truncate text-xs text-slate-400">{item.short_description}</p>
                  </div>

                  <div className="hidden sm:flex items-center gap-1 text-xs text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {Number(item.rating_avg).toFixed(1)}
                  </div>

                  <div className="inline-flex items-center gap-1 rounded-xl border border-nova-purple/30 bg-nova-purple/10 px-3 py-1.5 text-xs font-semibold text-nova-violet">
                    <ArrowUp className="h-3.5 w-3.5" />
                    {formatNumber(item.upvote_count)}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
