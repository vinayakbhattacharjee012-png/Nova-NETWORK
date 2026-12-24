import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Audit Logs' };

export default async function AdminLogsPage() {
  const supabase = getAdminSupabase();
  const { data } = supabase
    ? await supabase
        .from('admin_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100)
    : { data: [] };

  const logs = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Administrative Audit Logs</h1>
        <p className="mt-1 text-sm text-slate-400">
          Immutable log of moderation actions, role updates, and platform configuration changes.
        </p>
      </div>
      <div className="nova-panel divide-y divide-surface-border/70">
        {logs.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">No audit events recorded yet.</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs">
              <div>
                <code className="font-mono text-amber-300">{log.action}</code>
                <span className="ml-2 text-slate-400">
                  {log.target_type} {log.target_id ? `(${log.target_id})` : ''}
                </span>
              </div>
              <span className="text-slate-500">{formatRelativeTime(log.created_at)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
