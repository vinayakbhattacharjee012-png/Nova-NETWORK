import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-surface-border bg-navy-950/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-nova-purple to-nova-blue">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none">
                  <path
                    d="M12 2.5L20.5 7.5V16.5L12 21.5L3.5 16.5V7.5L12 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path d="M12 7L16.5 12L12 17L7.5 12L12 7Z" fill="currentColor" />
                </svg>
              </div>
              <span className="font-display text-sm font-bold tracking-wider text-white">
                NOVA NETWORK
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              A curated discovery ecosystem for Discord communities, bots, and creators. Built for
              trust, speed, and genuine engagement.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Discovery
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/gaming" className="hover:text-white transition">Gaming Divisions</Link></li>
              <li><Link href="/gaming/blox-fruits" className="hover:text-white transition">NOVA Blox Fruits</Link></li>
              <li><Link href="/servers" className="hover:text-white transition">Explore Servers</Link></li>
              <li><Link href="/bots" className="hover:text-white transition">Explore Bots</Link></li>
              <li><Link href="/categories" className="hover:text-white transition">Categories</Link></li>
              <li><Link href="/leaderboard" className="hover:text-white transition">Leaderboard</Link></li>
              <li><Link href="/search" className="hover:text-white transition">Search Directory</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition">How It Works</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Creators
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/submit/server" className="hover:text-white transition">Submit a Server</Link></li>
              <li><Link href="/submit/bot" className="hover:text-white transition">Submit a Bot</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition">Creator Dashboard</Link></li>
              <li><Link href="/dashboard/analytics" className="hover:text-white transition">Analytics</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white transition">About NOVA</Link></li>
              <li><Link href="/guidelines" className="hover:text-white transition">Listing Guidelines</Link></li>
              <li><Link href="/faq" className="hover:text-white transition">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-surface-border/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NOVA NETWORK. Not affiliated with Discord Inc.</p>
          <p>Protected by server-side validation, rate limiting &amp; Supabase RLS.</p>
        </div>
      </div>
    </footer>
  );
}
