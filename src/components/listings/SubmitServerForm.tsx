'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Category } from '@/types/database';
import { parseCsvList } from '@/lib/utils';

export function SubmitServerForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    guild_id: '',
    short_description: '',
    description: '',
    invite_url: '',
    icon_url: '',
    banner_url: '',
    website_url: '',
    category_id: categories[0]?.id ?? '',
    tags: '',
    member_count: '0',
    online_count: '0',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/servers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tags: parseCsvList(form.tags, 10),
          member_count: Number(form.member_count) || 0,
          online_count: Number(form.online_count) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit server.');
        return;
      }
      setCreatedSlug(data.server?.slug ?? null);
      router.refresh();
    } catch {
      setError('Network error while submitting server.');
    } finally {
      setSubmitting(false);
    }
  };

  if (createdSlug) {
    return (
      <div className="nova-panel p-10 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h2 className="font-display text-2xl font-bold text-white">Server submitted for review</h2>
        <p className="mx-auto max-w-md text-sm text-slate-400">
          Your Discord server has entered the moderation queue. Once approved, it will appear in
          the public directory and search results.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Button onClick={() => router.push(`/servers/${createdSlug}`)}>Preview Listing</Button>
          <Button variant="secondary" onClick={() => router.push('/dashboard/servers')}>
            My Servers
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="nova-panel space-y-6 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="nova-label">Server Name *</label>
          <input
            required
            minLength={2}
            maxLength={100}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Cloud Engineers Hub"
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Discord Server ID (Optional)</label>
          <input
            pattern="[0-9]{17,20}"
            value={form.guild_id}
            onChange={(e) => setForm({ ...form, guild_id: e.target.value })}
            placeholder="17-20 digit snowflake ID"
            className="nova-input font-mono"
          />
        </div>
      </div>

      <div>
        <label className="nova-label">Short Description *</label>
        <input
          required
          minLength={10}
          maxLength={200}
          value={form.short_description}
          onChange={(e) => setForm({ ...form, short_description: e.target.value })}
          placeholder="A crisp one-line summary shown on directory cards."
          className="nova-input"
        />
      </div>

      <div>
        <label className="nova-label">Full Description *</label>
        <textarea
          required
          minLength={20}
          maxLength={5000}
          rows={6}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Describe your community, channels, events, rules, and what makes it unique..."
          className="nova-input resize-y"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="nova-label">Discord Invite URL *</label>
          <input
            required
            type="url"
            value={form.invite_url}
            onChange={(e) => setForm({ ...form, invite_url: e.target.value })}
            placeholder="https://discord.gg/your-invite"
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Category *</label>
          <select
            required
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            className="nova-input"
          >
            {categories.length === 0 ? (
              <option value="">No categories loaded (seed database first)</option>
            ) : (
              categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="nova-label">Icon URL</label>
          <input
            type="url"
            value={form.icon_url}
            onChange={(e) => setForm({ ...form, icon_url: e.target.value })}
            placeholder="https://cdn.discordapp.com/..."
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Banner URL</label>
          <input
            type="url"
            value={form.banner_url}
            onChange={(e) => setForm({ ...form, banner_url: e.target.value })}
            placeholder="https://..."
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Website URL</label>
          <input
            type="url"
            value={form.website_url}
            onChange={(e) => setForm({ ...form, website_url: e.target.value })}
            placeholder="https://..."
            className="nova-input"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label className="nova-label">Tags (comma separated)</label>
          <input
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            placeholder="gaming, voice, chill"
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Member Count</label>
          <input
            type="number"
            min={0}
            value={form.member_count}
            onChange={(e) => setForm({ ...form, member_count: e.target.value })}
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Online Count</label>
          <input
            type="number"
            min={0}
            value={form.online_count}
            onChange={(e) => setForm({ ...form, online_count: e.target.value })}
            className="nova-input"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-3 border-t border-surface-border pt-5">
        <Button type="submit" size="lg" isLoading={submitting}>
          Submit Server for Review
        </Button>
      </div>
    </form>
  );
}
