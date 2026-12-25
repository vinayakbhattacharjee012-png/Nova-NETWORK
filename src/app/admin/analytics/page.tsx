import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { getPlatformStats } from '@/lib/supabase/queries';
import { AnalyticsChart } from '@/components/dashboard/AnalyticsChart';
import { formatNumber } from '@/lib/utils';
import type { ListingAnalyticPoint } from '@/types/database';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Website Analytics' };

export default async function AdminAnalyticsPage() {
  const [stats, supabase] = await Promise.all([getPlatformStats(), Promise.resolve(getAdminSupabase())]);

  let points: ListingAnalyticPoint[] = [];
  if (supabase) {
    const { data } = await supabase
      .from('listing_analytics')
      .select('date, views, invite_clicks, upvotes')
      .order('date', { ascending: true })
      .limit(180);

    const byDate = new Map<string, ListingAnalyticPoint>();
    for (const row of data ?? []) {
      const existing = byDate.get(row.date) ?? {
        date: row.date,
        views: 0,
        invite_clicks: 0,
        upvotes: 0,
      };
      existing.views += row.views ?? 0;
      existing.invite_clicks += row.invite_clicks ?? 0;
      existing.upvotes += row.upvotes ?? 0;
      byDate.set(row.date, existing);
    }
    points = Array.from(byDate.values());
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Website Analytics</h1>
        <p className="mt-1 text-sm text-slate-400">
          Platform-wide engagement aggregated from live Supabase records.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Approved Servers', value: stats.serversCount },
          { label: 'Approved Bots', value: stats.botsCount },
          { label: 'Total Upvotes', value: stats.totalVotes },
          { label: 'Total Reviews', value: stats.totalReviews },
        ].map((item) => (
          <div key={item.label} className="nova-panel p-5">
            <p className="text-xs text-slate-400">{item.label}</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">
              {formatNumber(item.value)}
            </p>
          </div>
        ))}
      </div>

      <div className="nova-panel p-6">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
          Daily Views &amp; Upvotes
        </h2>
        <AnalyticsChart data={points} />
      </div>
    </div>
  );
}
