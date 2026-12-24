import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({
  basePath,
  page,
  totalPages,
  searchParams,
}: {
  basePath: string;
  page: number;
  totalPages: number;
  searchParams: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  const buildHref = (targetPage: number) => {
    const sp = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, val]) => {
      if (val && key !== 'page') sp.set(key, val);
    });
    if (targetPage > 1) sp.set('page', String(targetPage));
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      {page > 1 ? (
        <Link
          href={buildHref(page - 1)}
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-surface-border bg-navy-900/80 px-3 text-xs font-medium text-slate-200 hover:border-nova-purple/50"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-1 rounded-xl border border-surface-border/40 px-3 text-xs text-slate-600">
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </span>
      )}

      <span className="px-3 text-xs text-slate-400">
        Page <strong className="text-white">{page}</strong> of{' '}
        <strong className="text-white">{totalPages}</strong>
      </span>

      {page < totalPages ? (
        <Link
          href={buildHref(page + 1)}
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-surface-border bg-navy-900/80 px-3 text-xs font-medium text-slate-200 hover:border-nova-purple/50"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-1 rounded-xl border border-surface-border/40 px-3 text-xs text-slate-600">
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );
}
