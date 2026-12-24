import React from 'react';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { AnalyticsChart } from '@/components/dashboard/AnalyticsChart';
import type { ListingAnalyticPoint } from '@/types/database';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Analytics' };

export default async function DashboardAnalyticsPage() {
  const user = await getCurrentUser();
  const supabase = getAdminSupabase();

  let points: ListingAnalyticPoint[] = [];
  if (supabase && user) {
    const [sIds, bIds] = await Promise.all([
      supabase.from('servers').select('id').eq('owner_id', user.id),
      supabase.from('bots').select('id').eq('owner_id', user.id),
    ]);
    const allIds = [
      ...(sIds.data ?? []).map((x) => x.id),
      ...(bIds.data ?? []).map((x) => x.id),
    ];

    if (allIds.length > 0) {
      const { data } = await supabase
        .from('listing_analytics')
        .select('date, views, invite_clicks, upvotes')
        .in('listing_id', allIds)
        .order('date', { ascending: true })
        .limit(90);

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
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Analytics</h1>
        <p className="mt-1 text-sm text-slate-400">
          Daily views and upvotes aggregated across your Discord listings.
        </p>
      </div>
      <div className="nova-panel p-6">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
          Views &amp; Upvotes Over Time
        </h2>
        <AnalyticsChart data={points} />
      </div>
    </div>
  );
}
