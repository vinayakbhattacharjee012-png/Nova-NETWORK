'use client';

import React, { useState } from 'react';
import { Check, Copy, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface KeyField {
  key: string;
  label: string;
  group: 'Discord OAuth2' | 'Supabase' | 'Security & Access';
  scope: 'Server-only' | 'Public';
  placeholder: string;
  configured: boolean;
}

export function AdminKeyManager({
  fields,
  resolvedAppUrl,
  resolvedRedirectUri,
  vercelApiConfigured,
}: {
  fields: KeyField[];
  resolvedAppUrl: string;
  resolvedRedirectUri: string;
  vercelApiConfigured: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<{
    mode?: string;
    message?: string;
    error?: string;
  } | null>(null);

  const nonEmptyEntries = Object.entries(values).filter(([, v]) => v.trim().length > 0);
  const envSnippet = nonEmptyEntries.map(([k, v]) => `${k}=${v.trim()}`).join('\n');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nonEmptyEntries.length === 0) {
      setResult({ error: 'Enter at least one key value before saving.' });
      return;
    }
    setSaving(true);
    setResult(null);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ updates: Object.fromEntries(nonEmptyEntries) }),
      });
      const data = (await res.json()) as { mode?: string; message?: string; error?: string };
      if (!res.ok) {
        setResult({ error: data.error || 'Could not update keys.' });
        return;
      }
      setResult({ mode: data.mode, message: data.message });
    } catch {
      setResult({ error: 'Network error while saving configuration.' });
    } finally {
      setSaving(false);
    }
  };

  const handleCopySnippet = async () => {
    if (!envSnippet) return;
    await navigator.clipboard.writeText(envSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const groups: KeyField['group'][] = ['Discord OAuth2', 'Supabase', 'Security & Access'];

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="nova-panel flex flex-col gap-3 border-amber-500/25 bg-amber-500/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div>
            <p className="text-sm font-semibold text-white">Owner-Only Key Configuration</p>
            <p className="mt-0.5 text-xs text-slate-400">
              Restricted to accounts with <code className="font-mono text-amber-300">role = admin</code>.
              Existing secrets are write-only and never sent back to the browser.
            </p>
          </div>
        </div>
        <Badge variant={vercelApiConfigured ? 'success' : 'warning'}>
          {vercelApiConfigured ? 'Vercel Sync Enabled' : 'Manual Vercel Export'}
        </Badge>
      </div>

      {/* Resolved URLs */}
      <div className="nova-panel divide-y divide-surface-border/70">
        <div className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-medium text-slate-400">Active Canonical App URL</span>
          <code className="font-mono text-xs text-nova-violet">{resolvedAppUrl}</code>
        </div>
        <div className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-medium text-slate-400">Active Discord Callback URI</span>
          <code className="font-mono text-xs text-nova-cyan">{resolvedRedirectUri}</code>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group} className="nova-panel p-6 space-y-4">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-nova-violet" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              {group}
            </h2>
          </div>

          <div className="space-y-4">
            {fields
              .filter((f) => f.group === group)
              .map((field) => {
                const isSecret = field.scope === 'Server-only';
                const showPlain = !isSecret || revealed[field.key];
                return (
                  <div key={field.key} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor={`key-${field.key}`} className="font-mono text-xs font-medium text-white">
                        {field.key}
                      </label>
                      <div className="flex items-center gap-1.5">
                        <Badge variant={isSecret ? 'purple' : 'blue'}>{field.scope}</Badge>
                        <Badge variant={field.configured ? 'success' : 'warning'}>
                          {field.configured ? 'Configured' : 'Missing'}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500">{field.label}</p>
                    <div className="relative">
                      <input
                        id={`key-${field.key}`}
                        type={showPlain ? 'text' : 'password'}
                        autoComplete="off"
                        value={values[field.key] ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={
                          field.configured
                            ? '•••••••• (leave blank to keep current value)'
                            : field.placeholder
                        }
                        className="nova-input font-mono pr-10"
                      />
                      {isSecret && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealed((prev) => ({ ...prev, [field.key]: !prev[field.key] }))
                          }
                          aria-label={showPlain ? 'Hide value' : 'Show value'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                        >
                          {showPlain ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      ))}

      {result?.error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          {result.error}
        </div>
      )}

      {result?.message && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200 space-y-2">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4" />
            <span>{result.message}</span>
          </div>
          {result.mode === 'manual_export' && envSnippet && (
            <div className="mt-2 space-y-2">
              <pre className="overflow-x-auto rounded-lg border border-surface-border bg-navy-950 p-3 font-mono text-[11px] text-slate-200">
                {envSnippet}
              </pre>
              <Button type="button" size="sm" variant="secondary" onClick={handleCopySnippet}>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy .env Snippet'}
              </Button>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-end gap-3">
        <Button type="submit" size="lg" isLoading={saving}>
          {vercelApiConfigured ? 'Save Keys to Vercel' : 'Validate & Generate .env Snippet'}
        </Button>
      </div>
    </form>
  );
}
