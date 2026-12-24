import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Platform Announcements' };

export default async function AdminAnnouncementsPage() {
  const supabase = getAdminSupabase();
  const { data } = supabase
    ? await supabase
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(25)
    : { data: [] };

  const items = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Platform Announcements</h1>
        <p className="mt-1 text-sm text-slate-400">
          Global banners shown at the top of NOVA NETWORK.
        </p>
      </div>
      <div className="nova-panel divide-y divide-surface-border/70">
        {items.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">No announcements published yet.</p>
        ) : (
          items.map((a) => (
            <div key={a.id} className="flex items-start justify-between gap-4 p-5">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white">{a.title}</p>
                  <Badge variant={a.is_active ? 'success' : 'neutral'}>
                    {a.is_active ? 'active' : 'inactive'}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-slate-400">{a.message}</p>
              </div>
              <span className="text-[11px] text-slate-500">{formatRelativeTime(a.created_at)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
