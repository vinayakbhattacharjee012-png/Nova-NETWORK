import React from 'react';
import Link from 'next/link';
import { ArrowUp, BadgeCheck, Server, Sparkles, Star } from 'lucide-react';
import type { BotListing } from '@/types/database';
import { Badge } from '@/components/ui/Badge';
import { formatNumber, getInitials } from '@/lib/utils';

export function BotCard({ bot }: { bot: BotListing }) {
  return (
    <article className="nova-card group flex flex-col p-5">
      <div className="flex items-start gap-3.5">
        <Link href={`/bots/${bot.slug}`} className="shrink-0">
          {bot.avatar_url ? (
            <img
              src={bot.avatar_url}
              alt={bot.name}
              className="h-12 w-12 rounded-xl border border-surface-border object-cover transition group-hover:border-nova-blue/50"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-nova-blue/30 bg-gradient-to-br from-nova-blue/25 to-nova-cyan/20 font-display text-sm font-bold text-white">
              {getInitials(bot.name)}
            </div>
          )}
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <Link
              href={`/bots/${bot.slug}`}
              className="truncate font-display text-base font-semibold text-white transition group-hover:text-blue-300"
            >
              {bot.name}
            </Link>
            {bot.is_verified && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-nova-cyan" aria-label="Verified bot" />
            )}
            {bot.is_featured && (
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-label="Featured bot" />
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
            {bot.short_description}
          </p>
        </div>
      </div>

      {/* Category & features */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {bot.category && <Badge variant="blue">{bot.category.name}</Badge>}
        {bot.prefix && (
          <Badge variant="default" className="font-mono text-[10px]">
            {bot.prefix}
          </Badge>
        )}
        {bot.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} variant="neutral">
            #{tag}
          </Badge>
        ))}
      </div>

      {/* Metrics footer */}
      <div className="mt-4 flex items-center justify-between border-t border-surface-border/60 pt-4 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1" title="Servers">
            <Server className="h-3.5 w-3.5 text-slate-500" />
            {formatNumber(bot.server_count)}
          </span>
          <span className="inline-flex items-center gap-1" title="Average rating">
            <Star className="h-3.5 w-3.5 text-amber-400/90" />
            {Number(bot.rating_avg).toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1 text-blue-300" title="Upvotes">
            <ArrowUp className="h-3.5 w-3.5" />
            {formatNumber(bot.upvote_count)}
          </span>
        </div>

        <Link
          href={`/bots/${bot.slug}`}
          className="rounded-lg border border-surface-border bg-navy-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-nova-blue/50 hover:bg-nova-blue/15 hover:text-white"
        >
          View
        </Link>
      </div>
    </article>
  );
}
