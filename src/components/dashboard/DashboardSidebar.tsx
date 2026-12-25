'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Bell,
  Bot,
  History,
  LayoutDashboard,
  Link2,
  Lock,
  PlusCircle,
  Server,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/servers', label: 'My Servers', icon: Server },
  { href: '/dashboard/bots', label: 'My Bots', icon: Bot },
  { href: '/dashboard/submit', label: 'Submit Listing', icon: PlusCircle },
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard/activity', label: 'Activity History', icon: History },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/connections', label: 'Connected Accounts', icon: Link2 },
  { href: '/dashboard/settings', label: 'Profile Settings', icon: Settings },
  { href: '/dashboard/security', label: 'Account Security', icon: Lock },
];

export function DashboardSidebar({ isStaff }: { isStaff: boolean }) {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-60 shrink-0">
      <nav className="nova-panel p-2.5 space-y-1">
        {ITEMS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition',
                active
                  ? 'bg-gradient-to-r from-nova-purple/25 to-nova-blue/15 text-white border border-nova-purple/30'
                  : 'text-slate-400 hover:bg-navy-850/80 hover:text-white border border-transparent'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}

        {isStaff && (
          <div className="pt-2 mt-2 border-t border-surface-border">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-amber-300 hover:bg-amber-500/10"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Admin Center
            </Link>
          </div>
        )}
      </nav>
    </aside>
  );
}
