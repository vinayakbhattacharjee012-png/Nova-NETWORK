'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Review } from '@/types/database';
import { formatRelativeTime, getInitials } from '@/lib/utils';

export function ReviewSection({
  listingType,
  listingId,
  initialReviews,
  isSignedIn,
}: {
  listingType: 'server' | 'bot';
  listingId: string;
  initialReviews: Review[];
  isSignedIn: boolean;
}) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listing_type: listingType,
          listing_id: listingId,
          rating,
          title,
          content,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit review.');
        return;
      }
      if (data.review) {
        setReviews((prev) => [
          data.review as Review,
          ...prev.filter((r) => r.user_id !== (data.review as Review).user_id),
        ]);
      }
      setTitle('');
      setContent('');
      setSuccess(true);
    } catch {
      setError('Network error while posting review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-white">
          Reviews <span className="text-sm font-normal text-slate-400">({reviews.length})</span>
        </h2>
      </div>

      {/* Write a review */}
      <div className="nova-panel p-5">
        {isSignedIn ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">Leave a review</p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} star`}
                    className="rounded-md p-1 transition hover:scale-110"
                  >
                    <Star
                      className={
                        value <= rating
                          ? 'h-5 w-5 fill-amber-400 text-amber-400'
                          : 'h-5 w-5 text-slate-600'
                      }
                    />
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline (optional)"
              className="nova-input"
            />
            <textarea
              rows={3}
              required
              minLength={10}
              maxLength={2000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your honest experience with this listing (minimum 10 characters)..."
              className="nova-input resize-none"
            />
            {error && <p className="text-xs text-rose-300">{error}</p>}
            {success && (
              <p className="text-xs text-emerald-300">Your review has been saved.</p>
            )}
            <div className="flex justify-end">
              <Button type="submit" size="sm" isLoading={submitting}>
                Post Review
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-300">
              Sign in with Discord to share a review and rate this listing.
            </p>
            <a
              href="/login"
              className="inline-flex h-9 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white hover:brightness-110"
            >
              Sign in with Discord
            </a>
          </div>
        )}
      </div>

      {/* Review list */}
      {reviews.length === 0 ? (
        <div className="nova-panel px-6 py-10 text-center text-sm text-slate-400">
          No reviews yet. Be the first member to review this listing.
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <div key={review.id} className="nova-panel p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {review.user?.avatar_url ? (
                    <img
                      src={review.user.avatar_url}
                      alt={review.user.username}
                      className="h-9 w-9 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-nova-purple/20 text-xs font-semibold text-nova-violet">
                      {getInitials(review.user?.global_name || review.user?.username || 'U')}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-white">
                      {review.user?.global_name || review.user?.username || 'Community Member'}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {formatRelativeTime(review.created_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={
                        i <= review.rating
                          ? 'h-3.5 w-3.5 fill-amber-400 text-amber-400'
                          : 'h-3.5 w-3.5 text-slate-700'
                      }
                    />
                  ))}
                </div>
              </div>
              {review.title && (
                <h3 className="mt-3 text-sm font-semibold text-white">{review.title}</h3>
              )}
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                {review.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
