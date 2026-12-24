import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Reports' };

export default async function AdminReportsPage() {
  const supabase = getAdminSupabase();
  const { data } = supabase
    ? await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)
    : { data: [] };

  const reports = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Reports Queue</h1>
        <p className="mt-1 text-sm text-slate-400">
          Investigate community reports and suspicious activity flags.
        </p>
      </div>

      {reports.length === 0 ? (
        <div className="nova-panel p-10 text-center text-sm text-slate-400">
          No reports submitted yet.
        </div>
      ) : (
        <div className="nova-panel divide-y divide-surface-border/70">
          {reports.map((r) => (
            <div key={r.id} className="p-5 space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Badge variant={r.status === 'open' ? 'danger' : 'success'}>{r.status}</Badge>
                  <span className="text-xs font-semibold text-white">{r.reason}</span>
                </div>
                <span className="text-[11px] text-slate-500">{formatRelativeTime(r.created_at)}</span>
              </div>
              <p className="text-xs text-slate-400">
                Target: <code className="font-mono text-slate-300">{r.listing_type}:{r.listing_id}</code>
              </p>
              {r.details && <p className="text-xs text-slate-300">{r.details}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
