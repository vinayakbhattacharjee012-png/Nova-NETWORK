import React from 'react';
import Link from 'next/link';
import { ArrowUp, Bot, Plus, Server, Star } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { formatNumber } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Dashboard Overview' };

export default async function DashboardOverviewPage() {
  const user = await getCurrentUser();
  const supabase = getAdminSupabase();

  const [serversRes, botsRes] = supabase && user
    ? await Promise.all([
        supabase
          .from('servers')
          .select('id, name, slug, status, upvote_count, rating_avg, review_count')
          .eq('owner_id', user.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('bots')
          .select('id, name, slug, status, upvote_count, rating_avg, review_count')
          .eq('owner_id', user.id)
          .order('created_at', { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }];

  const servers = serversRes.data ?? [];
  const bots = botsRes.data ?? [];
  const totalVotes =
    servers.reduce((s, r) => s + (r.upvote_count ?? 0), 0) +
    bots.reduce((s, r) => s + (r.upvote_count ?? 0), 0);
  const totalReviews =
    servers.reduce((s, r) => s + (r.review_count ?? 0), 0) +
    bots.reduce((s, r) => s + (r.review_count ?? 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            Welcome back, {user?.global_name || user?.username}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage your Discord servers, bots, reviews, and live analytics.
          </p>
        </div>
        <Link
          href="/dashboard/submit"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white shadow-nova-glow hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          New Listing
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'My Servers', value: servers.length, icon: Server },
          { label: 'My Bots', value: bots.length, icon: Bot },
          { label: 'Total Upvotes', value: totalVotes, icon: ArrowUp },
          { label: 'Total Reviews', value: totalReviews, icon: Star },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="nova-panel p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{stat.label}</span>
                <Icon className="h-4 w-4 text-nova-violet" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                {formatNumber(stat.value)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="nova-panel p-6">
        <h2 className="font-display text-base font-semibold text-white">Recent Listings</h2>
        {servers.length === 0 && bots.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">
            You haven&apos;t submitted any servers or bots yet. Start by creating your first listing.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-surface-border/70">
            {[
              ...servers.map((s) => ({ ...s, kind: 'server' as const })),
              ...bots.map((b) => ({ ...b, kind: 'bot' as const })),
            ].slice(0, 8).map((item) => (
              <div key={`${item.kind}-${item.id}`} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <Link
                    href={`/${item.kind}s/${item.slug}`}
                    className="truncate text-sm font-medium text-white hover:text-nova-violet"
                  >
                    {item.name}
                  </Link>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">{item.kind}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      item.status === 'approved'
                        ? 'success'
                        : item.status === 'pending'
                          ? 'warning'
                          : 'danger'
                    }
                  >
                    {item.status}
                  </Badge>
                  <span className="text-xs text-slate-400">{formatNumber(item.upvote_count)} votes</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
