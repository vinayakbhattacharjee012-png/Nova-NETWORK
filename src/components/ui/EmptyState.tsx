import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'nova-panel flex flex-col items-center justify-center px-6 py-16 text-center',
        className
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-nova-purple/25 bg-nova-purple/10 text-nova-violet">
        {icon}
      </div>
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-sm font-medium text-white shadow-nova-glow transition hover:brightness-110"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="nova-panel p-5">
      <div className="flex items-start gap-4">
        <div className="nova-skeleton h-12 w-12 shrink-0 rounded-xl" />
        <div className="flex-1 space-y-2.5">
          <div className="nova-skeleton h-4 w-3/5" />
          <div className="nova-skeleton h-3 w-full" />
          <div className="nova-skeleton h-3 w-4/5" />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between pt-4 border-t border-surface-border/60">
        <div className="nova-skeleton h-5 w-20 rounded-full" />
        <div className="nova-skeleton h-8 w-24 rounded-lg" />
      </div>
    </div>
  );
}
