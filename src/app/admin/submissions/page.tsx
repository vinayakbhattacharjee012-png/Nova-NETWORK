import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { AdminModerationActions } from '@/components/admin/AdminModerationActions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Submissions' };

export default async function AdminSubmissionsPage() {
  const supabase = getAdminSupabase();
  const [serversRes, botsRes] = supabase
    ? await Promise.all([
        supabase
          .from('servers')
          .select('id, name, slug, status, is_verified, short_description, created_at')
          .eq('status', 'pending')
          .order('created_at', { ascending: true }),
        supabase
          .from('bots')
          .select('id, name, slug, status, is_verified, short_description, created_at')
          .eq('status', 'pending')
          .order('created_at', { ascending: true }),
      ])
    : [{ data: [] }, { data: [] }];

  const pending = [
    ...(serversRes.data ?? []).map((s) => ({ ...s, kind: 'server' as const })),
    ...(botsRes.data ?? []).map((b) => ({ ...b, kind: 'bot' as const })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Submission Queue</h1>
        <p className="mt-1 text-sm text-slate-400">
          Approve, reject, or verify pending server and bot submissions.
        </p>
      </div>

      {pending.length === 0 ? (
        <div className="nova-panel p-10 text-center text-sm text-slate-400">
          Queue is clear — no pending submissions awaiting review.
        </div>
      ) : (
        <div className="nova-panel divide-y divide-surface-border/70">
          {pending.map((item) => (
            <div key={`${item.kind}-${item.id}`} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                  <Badge variant={item.kind === 'bot' ? 'blue' : 'purple'}>{item.kind}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-400">{item.short_description}</p>
              </div>
              <AdminModerationActions
                listingType={item.kind}
                listingId={item.id}
                status={item.status}
                isVerified={item.is_verified}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
