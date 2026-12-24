import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  Code2,
  ExternalLink,
  Globe,
  LifeBuoy,
  Server,
  Sparkles,
  Star,
  Terminal,
} from 'lucide-react';
import { getCurrentUser, isAdminOrModerator } from '@/lib/auth';
import { getBotBySlug, getReviewsForListing } from '@/lib/supabase/queries';
import { Badge } from '@/components/ui/Badge';
import { UpvoteButton } from '@/components/listings/UpvoteButton';
import { ReportModal } from '@/components/listings/ReportModal';
import { ReviewSection } from '@/components/listings/ReviewSection';
import { formatNumber, formatRelativeTime, getInitials, safeExternalUrl } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function BotDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [bot, user] = await Promise.all([getBotBySlug(slug), getCurrentUser()]);
  if (!bot) notFound();

  const privileged = await isAdminOrModerator(user);
  const canView = bot.status === 'approved' || (user && (user.id === bot.owner_id || privileged));
  if (!canView) notFound();

  const reviews = await getReviewsForListing('bot', bot.id);
  const safeInvite = safeExternalUrl(bot.invite_url);
  const safeWebsite = safeExternalUrl(bot.website_url);
  const safeSupport = safeExternalUrl(bot.support_server_url);
  const safeGithub = safeExternalUrl(bot.github_url);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/bots"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Explore Bots
      </Link>

      {bot.status !== 'approved' && (
        <div className="nova-panel border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          Status: <strong className="uppercase">{bot.status}</strong>. This listing is currently only
          visible to you and platform moderators.
        </div>
      )}

      {/* Header */}
      <div className="nova-panel overflow-hidden">
        {bot.banner_url ? (
          <img
            src={bot.banner_url}
            alt={`${bot.name} banner`}
            className="h-44 w-full object-cover sm:h-56"
          />
        ) : (
          <div className="h-28 w-full bg-gradient-to-r from-nova-blue/25 via-navy-850 to-nova-cyan/20" />
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              {bot.avatar_url ? (
                <img
                  src={bot.avatar_url}
                  alt={bot.name}
                  className="-mt-12 h-20 w-20 shrink-0 rounded-2xl border-4 border-navy-900 bg-navy-950 object-cover shadow-lg"
                />
              ) : (
                <div className="-mt-12 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-navy-900 bg-gradient-to-br from-nova-blue to-nova-cyan font-display text-2xl font-bold text-white shadow-lg">
                  {getInitials(bot.name)}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {bot.name}
                  </h1>
                  {bot.is_verified && (
                    <Badge variant="blue">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </Badge>
                  )}
                  {bot.is_featured && (
                    <Badge variant="warning">
                      <Sparkles className="h-3.5 w-3.5" />
                      Featured
                    </Badge>
                  )}
                </div>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">{bot.short_description}</p>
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
                  Invite Bot
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <UpvoteButton
                listingType="bot"
                listingId={bot.id}
                initialCount={bot.upvote_count}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <section className="nova-panel p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">About {bot.name}</h2>
              <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                {bot.description}
              </div>
            </div>

            {bot.features.length > 0 && (
              <div className="border-t border-surface-border/70 pt-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
                  Key Features
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {bot.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 rounded-xl border border-surface-border/60 bg-navy-950/60 px-3 py-2 text-xs text-slate-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-nova-cyan" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {bot.commands.length > 0 && (
              <div className="border-t border-surface-border/70 pt-6">
                <h3 className="flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
                  <Terminal className="h-4 w-4 text-nova-violet" />
                  Commands
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {bot.commands.map((cmd) => (
                    <code
                      key={cmd}
                      className="rounded-lg border border-surface-border bg-navy-950 px-2.5 py-1 font-mono text-xs text-nova-violet"
                    >
                      {cmd}
                    </code>
                  ))}
                </div>
              </div>
            )}
          </section>

          <ReviewSection
            listingType="bot"
            listingId={bot.id}
            initialReviews={reviews}
            isSignedIn={Boolean(user)}
          />
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="nova-panel p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Bot Information
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Bot ID</dt>
                <dd className="font-mono text-xs text-slate-200">{bot.discord_bot_id}</dd>
              </div>
              {bot.prefix && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Prefix</dt>
                  <dd className="font-mono text-xs text-nova-violet">{bot.prefix}</dd>
                </div>
              )}
              <div className="flex items-center justify-between">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <Server className="h-4 w-4 text-slate-500" />
                  Servers
                </dt>
                <dd className="font-semibold text-white">{formatNumber(bot.server_count)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 text-amber-400" />
                  Rating
                </dt>
                <dd className="font-semibold text-white">
                  {Number(bot.rating_avg).toFixed(1)} ({bot.review_count})
                </dd>
              </div>
              {bot.category && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Category</dt>
                  <dd>
                    <Badge variant="blue">{bot.category.name}</Badge>
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Added</dt>
                <dd className="text-slate-300">{formatRelativeTime(bot.created_at)}</dd>
              </div>
              {bot.owner && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Developer</dt>
                  <dd className="truncate max-w-[140px] font-medium text-slate-200">
                    {bot.owner.global_name || bot.owner.username}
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
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-surface-border text-xs font-medium text-slate-200 hover:border-nova-blue/40 hover:bg-navy-850"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Website
                </a>
              )}
              {safeSupport && (
                <a
                  href={safeSupport}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-surface-border text-xs font-medium text-slate-200 hover:border-nova-blue/40 hover:bg-navy-850"
                >
                  <LifeBuoy className="h-3.5 w-3.5" />
                  Support Server
                </a>
              )}
              {safeGithub && (
                <a
                  href={safeGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-surface-border text-xs font-medium text-slate-200 hover:border-nova-blue/40 hover:bg-navy-850"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
              <ReportModal listingType="bot" listingId={bot.id} listingName={bot.name} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
