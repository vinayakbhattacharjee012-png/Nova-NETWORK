'use client';

import React, { useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatNumber } from '@/lib/utils';

export function UpvoteButton({
  listingType,
  listingId,
  initialCount,
}: {
  listingType: 'server' | 'bot';
  listingId: string;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);
  const [voted, setVoted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVote = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listing_type: listingType, listing_id: listingId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to register upvote.');
        return;
      }
      setCount(data.upvote_count ?? count + 1);
      setVoted(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-stretch sm:items-end gap-1.5">
      <Button
        variant={voted ? 'secondary' : 'primary'}
        size="md"
        isLoading={loading}
        onClick={handleVote}
        disabled={voted}
      >
        {voted ? <Check className="h-4 w-4 text-emerald-400" /> : <ArrowUp className="h-4 w-4" />}
        <span>{voted ? 'Upvoted' : 'Upvote'}</span>
        <span className="ml-1 rounded-md bg-white/15 px-1.5 py-0.5 text-xs font-semibold">
          {formatNumber(count)}
        </span>
      </Button>
      {error && <p className="text-[11px] text-rose-300">{error}</p>}
    </div>
  );
}
