'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExternalLink, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatNumber } from '@/lib/utils';

interface OwnedListing {
  id: string;
  name: string;
  slug: string;
  status: string;
  upvote_count: number;
  review_count: number;
  is_verified: boolean;
}

export function OwnedListingsTable({
  kind,
  items,
}: {
  kind: 'server' | 'bot';
  items: OwnedListing[];
}) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This action cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/${kind}s/${id}`, { method: 'DELETE' });
      if (res.ok) router.refresh();
    } finally {
      setDeletingId(null);
    }
  };

  if (items.length === 0) {
    return (
      <div className="nova-panel p-10 text-center">
        <p className="text-sm text-slate-400">You have not submitted any {kind}s yet.</p>
        <Link
          href={`/submit/${kind}`}
          className="mt-4 inline-flex h-9 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white"
        >
          Submit {kind === 'server' ? 'Server' : 'Bot'}
        </Link>
      </div>
    );
  }

  return (
    <div className="nova-panel overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-surface-border text-[11px] uppercase tracking-wider text-slate-400">
          <tr>
            <th className="px-5 py-3.5">Name</th>
            <th className="px-5 py-3.5">Status</th>
            <th className="px-5 py-3.5">Upvotes</th>
            <th className="px-5 py-3.5">Reviews</th>
            <th className="px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border/60">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-navy-850/50">
              <td className="px-5 py-3.5 font-medium text-white">{item.name}</td>
              <td className="px-5 py-3.5">
                <Badge
                  variant={
                    item.status === 'approved'
                      ? 'success'
                      : item.status === 'pending'
                        ? 'warning'
                        : 'danger'
                  }
                >
                  {item.status}
                </Badge>
              </td>
              <td className="px-5 py-3.5 text-slate-300">{formatNumber(item.upvote_count)}</td>
              <td className="px-5 py-3.5 text-slate-300">{formatNumber(item.review_count)}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/${kind}s/${item.slug}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-surface-border px-2.5 text-[11px] text-slate-200 hover:bg-navy-800"
                  >
                    <ExternalLink className="h-3 w-3" />
                    View
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    isLoading={deletingId === item.id}
                    onClick={() => handleDelete(item.id, item.name)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
