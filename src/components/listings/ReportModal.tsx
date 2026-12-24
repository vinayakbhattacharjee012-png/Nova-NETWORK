'use client';

import React, { useState } from 'react';
import { Flag, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const REASONS = [
  'Spam or misleading description',
  'NSFW / inappropriate content',
  'Scam, phishing, or malicious link',
  'Impersonation or stolen identity',
  'Broken invite / dead listing',
  'Other rule violation',
];

export function ReportModal({
  listingType,
  listingId,
  listingName,
}: {
  listingType: 'server' | 'bot';
  listingId: string;
  listingName: string;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(REASONS[0]!);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listing_type: listingType,
          listing_id: listingId,
          reason,
          details,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit report.');
        return;
      }
      setDone(true);
    } catch {
      setError('Network error while submitting report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setDone(false);
          setError(null);
          setOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
      >
        <Flag className="h-3.5 w-3.5" />
        Report
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`Report ${listingName}`}
        description="Reports are reviewed privately by the NOVA NETWORK moderation team."
      >
        {done ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <p className="text-sm font-medium text-white">Report submitted</p>
            <p className="text-xs text-slate-400">
              Thank you for helping keep NOVA NETWORK safe and trustworthy.
            </p>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="nova-label">Reason</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="nova-input"
              >
                {REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="nova-label">Additional Details (Optional)</label>
              <textarea
                rows={4}
                maxLength={2000}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share context or evidence to help moderators review faster..."
                className="nova-input resize-none"
              />
            </div>
            {error && <p className="text-xs text-rose-300">{error}</p>}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="danger" isLoading={submitting}>
                Submit Report
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
