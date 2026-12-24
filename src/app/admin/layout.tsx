import React from 'react';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { getCurrentUser, isAdminOrModerator } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const allowed = await isAdminOrModerator(user);

  if (!allowed) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-300">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="font-display text-2xl font-bold text-white">Restricted Area</h1>
        <p className="mt-2 text-sm text-slate-400">
          The Admin Control Center is protected by strict role-based access control. Sign in with
          an authorized moderator or administrator account.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-xl border border-surface-border px-4 text-xs font-medium text-slate-200 hover:bg-navy-850"
          >
            Back Home
          </Link>
          <Link
            href="/login"
            className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <AdminSidebar />
        <div className="min-w-0 flex-1 space-y-6">{children}</div>
      </div>
    </div>
  );
}
