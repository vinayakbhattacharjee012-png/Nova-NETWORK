import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { getCategories } from '@/lib/supabase/queries';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Categories' };

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          Directory Taxonomy
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
          Browse Categories
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Explore Discord servers and bots organized by topic, utility, and community focus.
        </p>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          icon={<Compass className="h-6 w-6" />}
          title="No categories found"
          description="Connect Supabase and run supabase/seed.sql to initialize the NOVA NETWORK taxonomy."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.id} className="nova-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold text-white">{cat.name}</h2>
                  <Badge variant={cat.kind === 'bot' ? 'blue' : cat.kind === 'server' ? 'purple' : 'default'}>
                    {cat.kind === 'both' ? 'Servers & Bots' : cat.kind}
                  </Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{cat.description}</p>
              </div>
              <div className="mt-5 flex gap-2">
                {(cat.kind === 'server' || cat.kind === 'both') && (
                  <Link
                    href={`/servers?category=${cat.slug}`}
                    className="rounded-lg border border-surface-border bg-navy-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-nova-purple/50 hover:text-white"
                  >
                    Servers
                  </Link>
                )}
                {(cat.kind === 'bot' || cat.kind === 'both') && (
                  <Link
                    href={`/bots?category=${cat.slug}`}
                    className="rounded-lg border border-surface-border bg-navy-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-nova-blue/50 hover:text-white"
                  >
                    Bots
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
