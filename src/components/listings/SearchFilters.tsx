'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { Category } from '@/types/database';
import { Button } from '@/components/ui/Button';

export function SearchFilters({
  basePath,
  categories,
  initialQuery = '',
  initialCategory = '',
  initialSort = 'trending',
  initialVerified = false,
  kind,
}: {
  basePath: string;
  categories: Category[];
  initialQuery?: string;
  initialCategory?: string;
  initialSort?: string;
  initialVerified?: boolean;
  kind: 'server' | 'bot';
}) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState(initialSort);
  const [verified, setVerified] = useState(initialVerified);

  const apply = (next: { q?: string; category?: string; sort?: string; verified?: boolean }) => {
    const sp = new URLSearchParams();
    const qVal = (next.q ?? q).trim();
    const catVal = next.category ?? category;
    const sortVal = next.sort ?? sort;
    const verVal = next.verified ?? verified;
    if (qVal) sp.set('q', qVal);
    if (catVal) sp.set('category', catVal);
    if (sortVal && sortVal !== 'trending') sp.set('sort', sortVal);
    if (verVal) sp.set('verified', '1');
    const qs = sp.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        apply({});
      }}
      className="nova-panel p-4"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_200px_170px_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${kind}s by name, description, or keyword...`}
            className="nova-input pl-10"
          />
        </div>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            apply({ category: e.target.value });
          }}
          className="nova-input"
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            apply({ sort: e.target.value });
          }}
          className="nova-input"
          aria-label="Sort listings"
        >
          <option value="trending">Trending</option>
          <option value="newest">Recently Added</option>
          <option value="rating">Highest Rated</option>
          {kind === 'server' ? (
            <option value="members">Most Members</option>
          ) : (
            <option value="servers">Most Servers</option>
          )}
        </select>

        <Button type="submit" variant="secondary">
          <SlidersHorizontal className="h-4 w-4" />
          Apply
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => {
              setVerified(e.target.checked);
              apply({ verified: e.target.checked });
            }}
            className="h-3.5 w-3.5 rounded border-surface-border bg-navy-950 text-nova-purple focus:ring-nova-purple/40"
          />
          Verified listings only
        </label>

        {(q || category || sort !== 'trending' || verified) && (
          <button
            type="button"
            onClick={() => {
              setQ('');
              setCategory('');
              setSort('trending');
              setVerified(false);
              router.push(basePath);
            }}
            className="text-nova-violet hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>
    </form>
  );
}
