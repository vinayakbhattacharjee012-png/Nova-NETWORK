'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Category } from '@/types/database';
import { parseCsvList } from '@/lib/utils';

export function SubmitBotForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    discord_bot_id: '',
    prefix: '/',
    short_description: '',
    description: '',
    invite_url: '',
    avatar_url: '',
    banner_url: '',
    website_url: '',
    support_server_url: '',
    github_url: '',
    category_id: categories[0]?.id ?? '',
    tags: '',
    features: '',
    commands: '',
    server_count: '0',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/bots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tags: parseCsvList(form.tags, 10),
          features: parseCsvList(form.features, 20),
          commands: parseCsvList(form.commands, 40),
          server_count: Number(form.server_count) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit bot.');
        return;
      }
      setCreatedSlug(data.bot?.slug ?? null);
      router.refresh();
    } catch {
      setError('Network error while submitting bot.');
    } finally {
      setSubmitting(false);
    }
  };

  if (createdSlug) {
    return (
      <div className="nova-panel p-10 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h2 className="font-display text-2xl font-bold text-white">Bot submitted for review</h2>
        <p className="mx-auto max-w-md text-sm text-slate-400">
          Your Discord bot has been queued for moderator verification. You can monitor its status
          from your creator dashboard.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Button onClick={() => router.push(`/bots/${createdSlug}`)}>Preview Listing</Button>
          <Button variant="secondary" onClick={() => router.push('/dashboard/bots')}>
            My Bots
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="nova-panel space-y-6 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="nova-label">Bot Name *</label>
          <input
            required
            minLength={2}
            maxLength={100}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Sentinel Guard"
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Discord Bot ID *</label>
          <input
            required
            pattern="[0-9]{17,20}"
            value={form.discord_bot_id}
            onChange={(e) => setForm({ ...form, discord_bot_id: e.target.value })}
            placeholder="17-20 digit ID"
            className="nova-input font-mono"
          />
        </div>
        <div>
          <label className="nova-label">Command Prefix</label>
          <input
            maxLength={20}
            value={form.prefix}
            onChange={(e) => setForm({ ...form, prefix: e.target.value })}
            placeholder="/ or !"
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
          placeholder="Concise summary shown on bot cards."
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
          placeholder="Explain your bot's capabilities, setup steps, permissions, and use cases..."
          className="nova-input resize-y"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="nova-label">Bot Invite URL *</label>
          <input
            required
            type="url"
            value={form.invite_url}
            onChange={(e) => setForm({ ...form, invite_url: e.target.value })}
            placeholder="https://discord.com/oauth2/authorize?client_id=..."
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="nova-label">Avatar URL</label>
          <input
            type="url"
            value={form.avatar_url}
            onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
            placeholder="https://cdn.discordapp.com/..."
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
        <div>
          <label className="nova-label">Support Server URL</label>
          <input
            type="url"
            value={form.support_server_url}
            onChange={(e) => setForm({ ...form, support_server_url: e.target.value })}
            placeholder="https://discord.gg/..."
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">GitHub Repository URL</label>
          <input
            type="url"
            value={form.github_url}
            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
            placeholder="https://github.com/..."
            className="nova-input"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="nova-label">Tags (comma separated)</label>
          <input
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            placeholder="moderation, automod, logs"
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Estimated Server Count</label>
          <input
            type="number"
            min={0}
            value={form.server_count}
            onChange={(e) => setForm({ ...form, server_count: e.target.value })}
            className="nova-input"
          />
        </div>
      </div>

      <div>
        <label className="nova-label">Features (comma separated)</label>
        <input
          value={form.features}
          onChange={(e) => setForm({ ...form, features: e.target.value })}
          placeholder="Anti-raid protection, Audit logs, Slash commands"
          className="nova-input"
        />
      </div>

      <div>
        <label className="nova-label">Commands (comma separated)</label>
        <input
          value={form.commands}
          onChange={(e) => setForm({ ...form, commands: e.target.value })}
          placeholder="/setup, /ban, /timeout, /logs"
          className="nova-input font-mono"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-3 border-t border-surface-border pt-5">
        <Button type="submit" size="lg" isLoading={submitting}>
          Submit Bot for Review
        </Button>
      </div>
    </form>
  );
}
