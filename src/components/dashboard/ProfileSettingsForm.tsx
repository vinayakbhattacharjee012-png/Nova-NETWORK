'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import type { UserProfile } from '@/types/database';

export function ProfileSettingsForm({ user }: { user: UserProfile }) {
  const [bio, setBio] = useState(user.bio ?? '');
  const [website, setWebsite] = useState(user.website ?? '');
  const [emailNotifications, setEmailNotifications] = useState(user.email_notifications);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bio,
          website,
          email_notifications: emailNotifications,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not update profile.');
        return;
      }
      setMessage('Profile preferences saved.');
    } catch {
      setError('Network error while saving profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="nova-panel space-y-5 p-6">
      <div>
        <label className="nova-label">Bio</label>
        <textarea
          rows={4}
          maxLength={500}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell the community about your Discord projects..."
          className="nova-input resize-none"
        />
      </div>
      <div>
        <label className="nova-label">Website</label>
        <input
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder="https://yoursite.com"
          className="nova-input"
        />
      </div>
      <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-300">
        <input
          type="checkbox"
          checked={emailNotifications}
          onChange={(e) => setEmailNotifications(e.target.checked)}
          className="h-4 w-4 rounded border-surface-border bg-navy-950 text-nova-purple"
        />
        Receive email notifications for listing moderation updates
      </label>

      {error && <p className="text-xs text-rose-300">{error}</p>}
      {message && <p className="text-xs text-emerald-300">{message}</p>}

      <div className="flex justify-end">
        <Button type="submit" isLoading={saving}>
          Save Settings
        </Button>
      </div>
    </form>
  );
}
