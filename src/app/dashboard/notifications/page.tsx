import React from 'react';
import { Bell } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Notifications' };

export default async function DashboardNotificationsPage() {
  const user = await getCurrentUser();
  const supabase = getAdminSupabase();
  const { data } = supabase && user
    ? await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50)
    : { data: [] };

  const notifications = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Notifications</h1>
        <p className="mt-1 text-sm text-slate-400">
          Moderation updates, verification badges, and platform alerts.
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="nova-panel flex flex-col items-center py-14 text-center">
          <Bell className="h-8 w-8 text-slate-600" />
          <p className="mt-3 text-sm text-slate-400">You&apos;re all caught up — no notifications yet.</p>
        </div>
      ) : (
        <div className="nova-panel divide-y divide-surface-border/70">
          {notifications.map((n) => (
            <div key={n.id} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-sm font-semibold text-white">{n.title}</h3>
                <span className="text-[11px] text-slate-500">{formatRelativeTime(n.created_at)}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{n.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
