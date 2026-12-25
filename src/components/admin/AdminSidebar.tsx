'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  BarChart3,
  CheckSquare,
  Flag,
  FolderTree,
  LayoutDashboard,
  Megaphone,
  Server,
  Settings,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ITEMS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/submissions', label: 'Submissions', icon: CheckSquare },
  { href: '/admin/listings', label: 'Manage Listings', icon: Server },
  { href: '/admin/reports', label: 'Reports', icon: Flag },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/analytics', label: 'Website Analytics', icon: BarChart3 },
  { href: '/admin/announcements', label: 'Announcements', icon: Megaphone },
  { href: '/admin/logs', label: 'Audit Logs', icon: Activity },
  { href: '/admin/settings', label: 'System Settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-full lg:w-60 shrink-0">
      <nav className="nova-panel border-amber-500/20 p-2.5 space-y-1">
        <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">
          Admin Control Center
        </p>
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
                  ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                  : 'text-slate-400 hover:bg-navy-850/80 hover:text-white border border-transparent'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
