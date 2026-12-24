import React from 'react';
import { getCurrentUser } from '@/lib/auth';
import { ProfileSettingsForm } from '@/components/dashboard/ProfileSettingsForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Profile Settings' };

export default async function DashboardSettingsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Profile Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Your Discord identity syncs automatically on sign-in. Update your public creator bio
          and preferences below.
        </p>
      </div>
      <ProfileSettingsForm user={user} />
    </div>
  );
}
