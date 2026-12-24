'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export function AdminModerationActions({
  listingType,
  listingId,
  status,
  isVerified,
}: {
  listingType: 'server' | 'bot';
  listingId: string;
  status: string;
  isVerified: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);

  const act = async (
    action: 'approve' | 'reject' | 'suspend' | 'verify' | 'unverify' | 'feature' | 'unfeature' | 'delete'
  ) => {
    setBusy(action);
    try {
      await fetch('/api/admin/moderation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listing_type: listingType, listing_id: listingId, action }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      {status !== 'approved' && (
        <Button size="sm" variant="primary" isLoading={busy === 'approve'} onClick={() => act('approve')}>
          Approve
        </Button>
      )}
      {status === 'pending' && (
        <Button size="sm" variant="danger" isLoading={busy === 'reject'} onClick={() => act('reject')}>
          Reject
        </Button>
      )}
      {status === 'approved' && (
        <Button size="sm" variant="secondary" isLoading={busy === 'suspend'} onClick={() => act('suspend')}>
          Suspend
        </Button>
      )}
      <Button
        size="sm"
        variant="outline"
        isLoading={busy === 'verify' || busy === 'unverify'}
        onClick={() => act(isVerified ? 'unverify' : 'verify')}
      >
        {isVerified ? 'Unverify' : 'Verify'}
      </Button>
    </div>
  );
}
