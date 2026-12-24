import React from 'react';
import Link from 'next/link';
import { Bot, Server } from 'lucide-react';

export const metadata = { title: 'Submit Listing' };

export default function DashboardSubmitHubPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Submit a Listing</h1>
        <p className="mt-1 text-sm text-slate-400">
          Choose whether you want to list a Discord community server or a Discord bot.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/submit/server" className="nova-card p-6 space-y-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nova-purple/15 text-nova-violet">
            <Server className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-semibold text-white">Submit Discord Server</h2>
          <p className="text-xs leading-relaxed text-slate-400">
            Grow your community by listing its invite link, categories, tags, and member count.
          </p>
        </Link>

        <Link href="/submit/bot" className="nova-card p-6 space-y-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nova-blue/15 text-blue-300">
            <Bot className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-semibold text-white">Submit Discord Bot</h2>
          <p className="text-xs leading-relaxed text-slate-400">
            Showcase your bot&apos;s features, slash commands, website, support server, and source.
          </p>
        </Link>
      </div>
    </div>
  );
}
