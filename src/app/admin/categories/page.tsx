import React from 'react';
import { getCategories } from '@/lib/supabase/queries';
import { Badge } from '@/components/ui/Badge';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Categories' };

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Manage Categories</h1>
        <p className="mt-1 text-sm text-slate-400">
          Category taxonomy used across server and bot directories.
        </p>
      </div>
      <div className="nova-panel divide-y divide-surface-border/70">
        {categories.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">
            No categories found. Run <code className="font-mono text-nova-violet">supabase/seed.sql</code>.
          </p>
        ) : (
          categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="text-sm font-medium text-white">{c.name}</p>
                <p className="text-xs text-slate-400">{c.description}</p>
              </div>
              <Badge variant={c.kind === 'bot' ? 'blue' : 'purple'}>{c.kind}</Badge>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
