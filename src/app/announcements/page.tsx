import React from 'react';
import { Megaphone } from 'lucide-react';
import { getActiveAnnouncements } from '@/lib/supabase/queries';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Announcements' };

export default async function AnnouncementsPage() {
  const announcements = await getActiveAnnouncements();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          <Megaphone className="h-3.5 w-3.5" />
          Broadcasts
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Announcements
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Official platform notices published directly from the NOVA NETWORK Admin Center.
        </p>
      </div>

      {announcements.length === 0 ? (
        <EmptyState
          icon={<Megaphone className="h-6 w-6" />}
          title="No active announcements"
          description="Official updates from administrators will appear here automatically."
          actionLabel="View Changelog"
          actionHref="/changelog"
        />
      ) : (
        <div className="space-y-4">
          {announcements.map((a) => (
            <div key={a.id} className="nova-panel p-6 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      a.severity === 'warning'
                        ? 'warning'
                        : a.severity === 'feature'
                          ? 'purple'
                          : 'blue'
                    }
                  >
                    {a.severity}
                  </Badge>
                  <h2 className="font-display text-base font-semibold text-white">{a.title}</h2>
                </div>
                <span className="text-xs text-slate-500">{formatRelativeTime(a.created_at)}</span>
              </div>
              <p className="text-sm text-slate-300">{a.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
