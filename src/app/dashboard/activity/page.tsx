import React from 'react';
import { History } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Activity History' };

export default async function DashboardActivityPage() {
  const user = await getCurrentUser();
  const supabase = getAdminSupabase();

  const [votesRes, reviewsRes] = supabase && user
    ? await Promise.all([
        supabase
          .from('votes')
          .select('id, listing_type, listing_id, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(20),
        supabase
          .from('reviews')
          .select('id, listing_type, listing_id, rating, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(20),
      ])
    : [{ data: [] }, { data: [] }];

  const events = [
    ...(votesRes.data ?? []).map((v) => ({
      id: `vote-${v.id}`,
      type: 'Upvote' as const,
      detail: `Upvoted a ${v.listing_type} listing`,
      at: v.created_at,
    })),
    ...(reviewsRes.data ?? []).map((r) => ({
      id: `review-${r.id}`,
      type: 'Review' as const,
      detail: `Rated a ${r.listing_type} listing ${r.rating}/5`,
      at: r.created_at,
    })),
  ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Activity History</h1>
        <p className="mt-1 text-sm text-slate-400">
          Your recent upvotes and reviews recorded on NOVA NETWORK.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="nova-panel flex flex-col items-center py-14 text-center">
          <History className="h-8 w-8 text-slate-600" />
          <p className="mt-3 text-sm text-slate-400">No activity recorded yet.</p>
        </div>
      ) : (
        <div className="nova-panel divide-y divide-surface-border/70">
          {events.map((ev) => (
            <div key={ev.id} className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs">
              <div className="flex items-center gap-2.5">
                <Badge variant={ev.type === 'Upvote' ? 'purple' : 'blue'}>{ev.type}</Badge>
                <span className="text-slate-200">{ev.detail}</span>
              </div>
              <span className="text-slate-500">{formatRelativeTime(ev.at)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
