import React from 'react';
import Link from 'next/link';
import { ArrowUp, BadgeCheck, Sparkles, Star, Users } from 'lucide-react';
import type { ServerListing } from '@/types/database';
import { Badge } from '@/components/ui/Badge';
import { formatNumber, getInitials } from '@/lib/utils';

export function ServerCard({ server }: { server: ServerListing }) {
  return (
    <article className="nova-card group flex flex-col p-5">
      <div className="flex items-start gap-3.5">
        <Link href={`/servers/${server.slug}`} className="shrink-0">
          {server.icon_url ? (
            <img
              src={server.icon_url}
              alt={server.name}
              className="h-12 w-12 rounded-xl border border-surface-border object-cover transition group-hover:border-nova-purple/50"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-nova-purple/30 bg-gradient-to-br from-nova-purple/25 to-nova-blue/20 font-display text-sm font-bold text-white">
              {getInitials(server.name)}
            </div>
          )}
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <Link
              href={`/servers/${server.slug}`}
              className="truncate font-display text-base font-semibold text-white transition group-hover:text-nova-violet"
            >
              {server.name}
            </Link>
            {server.is_verified && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-nova-blue" aria-label="Verified server" />
            )}
            {server.is_featured && (
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-label="Featured server" />
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
            {server.short_description}
          </p>
        </div>
      </div>

      {/* Category & tags */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {server.category && <Badge variant="purple">{server.category.name}</Badge>}
        {server.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} variant="neutral">
            #{tag}
          </Badge>
        ))}
      </div>

      {/* Metrics footer */}
      <div className="mt-auto flex items-center justify-between border-t border-surface-border/60 pt-4 mt-4 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1" title="Members">
            <Users className="h-3.5 w-3.5 text-slate-500" />
            {formatNumber(server.member_count)}
          </span>
          <span className="inline-flex items-center gap-1" title="Average rating">
            <Star className="h-3.5 w-3.5 text-amber-400/90" />
            {Number(server.rating_avg).toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1 text-nova-violet" title="Upvotes">
            <ArrowUp className="h-3.5 w-3.5" />
            {formatNumber(server.upvote_count)}
          </span>
        </div>

        <Link
          href={`/servers/${server.slug}`}
          className="rounded-lg border border-surface-border bg-navy-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-nova-purple/50 hover:bg-nova-purple/15 hover:text-white"
        >
          View
        </Link>
      </div>
    </article>
  );
}
