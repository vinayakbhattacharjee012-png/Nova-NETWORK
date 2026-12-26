'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bot,
  ChevronDown,
  Compass,
  Gamepad2,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Server,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';
import type { UserProfile } from '@/types/database';

export function Navbar({ user }: { user: UserProfile | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  const navLinks = [
    { href: '/gaming', label: 'Gaming', icon: Gamepad2 },
    { href: '/servers', label: 'Servers', icon: Server },
    { href: '/bots', label: 'Bots', icon: Bot },
    { href: '/categories', label: 'Categories', icon: Compass },
    { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUserMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border/80 bg-void/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-nova-purple to-nova-blue shadow-nova-glow">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none">
              <path
                d="M12 2.5L20.5 7.5V16.5L12 21.5L3.5 16.5V7.5L12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M12 7L16.5 12L12 17L7.5 12L12 7Z"
                fill="currentColor"
                fillOpacity="0.9"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-white">
              NOVA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-nova-violet">
              Network
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition',
                  active
                    ? 'bg-nova-purple/15 text-white border border-nova-purple/25'
                    : 'text-slate-300 hover:bg-navy-850/80 hover:text-white border border-transparent'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2.5">
          <form onSubmit={handleSearch} className="hidden lg:flex relative w-56 xl:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search servers & bots..."
              className="w-full rounded-xl border border-surface-border bg-navy-900/70 py-1.5 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 transition focus:border-nova-purple/60 focus:outline-none focus:ring-2 focus:ring-nova-purple/15"
            />
          </form>

          <Link
            href="/dashboard/submit"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl border border-surface-border bg-navy-850/80 px-3 text-xs font-medium text-slate-100 transition hover:border-nova-purple/40 hover:bg-navy-800"
          >
            <Plus className="h-3.5 w-3.5 text-nova-violet" />
            Submit
          </Link>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex h-9 items-center gap-2 rounded-xl border border-surface-border bg-navy-900/90 pl-1.5 pr-2.5 text-xs font-medium text-slate-100 transition hover:border-nova-purple/40"
              >
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.username}
                    className="h-6 w-6 rounded-lg object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-nova-purple/25 text-[10px] font-bold text-nova-violet">
                    {getInitials(user.global_name || user.username)}
                  </span>
                )}
                <span className="hidden sm:inline max-w-[100px] truncate">
                  {user.global_name || user.username}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {userMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setUserMenuOpen(false)}
                  />
                  <div className="nova-panel absolute right-0 z-20 mt-2 w-52 p-1.5 animate-fade-in">
                    <div className="border-b border-surface-border px-3 py-2">
                      <p className="truncate text-xs font-semibold text-white">
                        {user.global_name || user.username}
                      </p>
                      <p className="truncate text-[11px] text-slate-400 capitalize">{user.role}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-200 hover:bg-navy-800"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5 text-nova-violet" />
                      User Dashboard
                    </Link>
                    {(user.role === 'admin' || user.role === 'moderator') && (
                      <Link
                        href="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-amber-300 hover:bg-amber-500/10"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Admin Center
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/10"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white shadow-nova-glow transition hover:brightness-110"
            >
              Sign in
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-surface-border text-slate-300 md:hidden hover:bg-navy-850"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-surface-border bg-navy-950/95 px-4 pb-5 pt-4 md:hidden animate-fade-in">
          <form onSubmit={handleSearch} className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search servers & bots..."
              className="nova-input pl-9 py-2"
            />
          </form>
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-navy-850"
                >
                  <Icon className="h-4 w-4 text-nova-violet" />
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/dashboard/submit"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-navy-850"
            >
              <Plus className="h-4 w-4 text-nova-violet" />
              Submit Listing
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
