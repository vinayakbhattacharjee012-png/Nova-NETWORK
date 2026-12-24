import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  ExternalLink,
  Globe,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { getCurrentUser, isAdminOrModerator } from '@/lib/auth';
import { getReviewsForListing, getServerBySlug } from '@/lib/supabase/queries';
import { Badge } from '@/components/ui/Badge';
import { UpvoteButton } from '@/components/listings/UpvoteButton';
import { ReportModal } from '@/components/listings/ReportModal';
import { ReviewSection } from '@/components/listings/ReviewSection';
import { formatNumber, formatRelativeTime, getInitials, safeExternalUrl } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function ServerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [server, user] = await Promise.all([getServerBySlug(slug), getCurrentUser()]);
  if (!server) notFound();

  const privileged = await isAdminOrModerator(user);
  const canView =
    server.status === 'approved' || (user && (user.id === server.owner_id || privileged));
  if (!canView) notFound();

  const reviews = await getReviewsForListing('server', server.id);
  const safeInvite = safeExternalUrl(server.invite_url);
  const safeWebsite = safeExternalUrl(server.website_url);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/servers"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Explore Servers
      </Link>

      {server.status !== 'approved' && (
        <div className="nova-panel border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          Status: <strong className="uppercase">{server.status}</strong>. This listing is currently
          only visible to you and platform moderators.
        </div>
      )}

      {/* Header panel */}
      <div className="nova-panel overflow-hidden">
        {server.banner_url ? (
          <img
            src={server.banner_url}
            alt={`${server.name} banner`}
            className="h-44 w-full object-cover sm:h-56"
          />
        ) : (
          <div className="h-28 w-full bg-gradient-to-r from-nova-purple/25 via-navy-850 to-nova-blue/25" />
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              {server.icon_url ? (
                <img
                  src={server.icon_url}
                  alt={server.name}
                  className="-mt-12 h-20 w-20 shrink-0 rounded-2xl border-4 border-navy-900 bg-navy-950 object-cover shadow-lg"
                />
              ) : (
                <div className="-mt-12 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-navy-900 bg-gradient-to-br from-nova-purple to-nova-blue font-display text-2xl font-bold text-white shadow-lg">
                  {getInitials(server.name)}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {server.name}
                  </h1>
                  {server.is_verified && (
                    <Badge variant="blue">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </Badge>
                  )}
                  {server.is_featured && (
                    <Badge variant="warning">
                      <Sparkles className="h-3.5 w-3.5" />
                      Featured
                    </Badge>
                  )}
                </div>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                  {server.short_description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {safeInvite && (
                <a
                  href={safeInvite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-sm font-semibold text-white shadow-nova-glow hover:brightness-110"
                >
                  Join Server
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <UpvoteButton
                listingType="server"
                listingId={server.id}
                initialCount={server.upvote_count}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <section className="nova-panel p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-white">About this Server</h2>
            <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-300">
              {server.description}
            </div>

            {server.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 border-t border-surface-border/70 pt-5">
                {server.tags.map((tag) => (
                  <Link key={tag} href={`/servers?tag=${encodeURIComponent(tag)}`}>
                    <Badge variant="neutral" className="hover:border-nova-purple/50 hover:text-white">
                      #{tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <ReviewSection
            listingType="server"
            listingId={server.id}
            initialReviews={reviews}
            isSignedIn={Boolean(user)}
          />
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="nova-panel p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Server Overview
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-slate-500" />
                  Members
                </dt>
                <dd className="font-semibold text-white">{formatNumber(server.member_count)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 text-amber-400" />
                  Rating
                </dt>
                <dd className="font-semibold text-white">
                  {Number(server.rating_avg).toFixed(1)} ({server.review_count})
                </dd>
              </div>
              {server.category && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Category</dt>
                  <dd>
                    <Badge variant="purple">{server.category.name}</Badge>
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Listed</dt>
                <dd className="text-slate-300">{formatRelativeTime(server.created_at)}</dd>
              </div>
              {server.owner && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Owner</dt>
                  <dd className="text-slate-200 font-medium truncate max-w-[140px]">
                    {server.owner.global_name || server.owner.username}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-col gap-2 border-t border-surface-border/70 pt-4">
              {safeWebsite && (
                <a
                  href={safeWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-surface-border text-xs font-medium text-slate-200 hover:border-nova-purple/40 hover:bg-navy-850"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Website
                </a>
              )}
              <ReportModal
                listingType="server"
                listingId={server.id}
                listingName={server.name}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
