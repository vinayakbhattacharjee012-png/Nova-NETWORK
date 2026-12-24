import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getCategories } from '@/lib/supabase/queries';
import { SubmitBotForm } from '@/components/listings/SubmitBotForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Submit Bot' };

export default async function SubmitBotPage() {
  const [user, categories] = await Promise.all([getCurrentUser(), getCategories()]);
  const botCategories = categories.filter((c) => c.kind === 'bot' || c.kind === 'both');

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
          Submit Listing
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-white">Submit a Discord Bot</h1>
        <p className="mt-2 text-sm text-slate-400">
          Register your bot with its Discord ID, OAuth2 invite link, features, and commands.
        </p>
      </div>

      {!user ? (
        <div className="nova-panel p-10 text-center space-y-4">
          <h2 className="font-display text-xl font-semibold text-white">Sign in required</h2>
          <p className="mx-auto max-w-md text-sm text-slate-400">
            Authenticate with Discord so you can manage, edit, and track analytics for your bot.
          </p>
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-6 text-sm font-semibold text-white shadow-nova-glow hover:brightness-110"
          >
            Sign in with Discord
          </Link>
        </div>
      ) : (
        <SubmitBotForm categories={botCategories} />
      )}
    </div>
  );
}
