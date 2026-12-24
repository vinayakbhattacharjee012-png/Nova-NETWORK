import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { formatNumber } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Overview' };

export default async function AdminOverviewPage() {
  const supabase = getAdminSupabase();

  const [pendingServers, pendingBots, openReports, usersCount, serversCount, botsCount] = supabase
    ? await Promise.all([
        supabase.from('servers').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('bots').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('reports').select('id', { count: 'exact', head: true }).eq('status', 'open'),
        supabase.from('users').select('id', { count: 'exact', head: true }),
        supabase.from('servers').select('id', { count: 'exact', head: true }),
        supabase.from('bots').select('id', { count: 'exact', head: true }),
      ])
    : [{ count: 0 }, { count: 0 }, { count: 0 }, { count: 0 }, { count: 0 }, { count: 0 }];

  const stats = [
    { label: 'Pending Servers', value: pendingServers.count ?? 0, tone: 'text-amber-300' },
    { label: 'Pending Bots', value: pendingBots.count ?? 0, tone: 'text-amber-300' },
    { label: 'Open Reports', value: openReports.count ?? 0, tone: 'text-rose-300' },
    { label: 'Registered Users', value: usersCount.count ?? 0, tone: 'text-white' },
    { label: 'Total Servers', value: serversCount.count ?? 0, tone: 'text-nova-violet' },
    { label: 'Total Bots', value: botsCount.count ?? 0, tone: 'text-blue-300' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Platform Overview</h1>
        <p className="mt-1 text-sm text-slate-400">
          Real-time moderation queue and ecosystem health directly from Supabase.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="nova-panel p-5">
            <p className="text-xs font-medium text-slate-400">{s.label}</p>
            <p className={`mt-2 font-display text-3xl font-bold ${s.tone}`}>
              {formatNumber(s.value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
