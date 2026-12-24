'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Support',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to send message.');
        return;
      }
      setSent(true);
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="nova-panel p-10 text-center space-y-3">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h2 className="font-display text-xl font-semibold text-white">Message received</h2>
        <p className="text-sm text-slate-400">
          Thanks for contacting NOVA NETWORK. Our team will review your inquiry shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="nova-panel space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="nova-label">Name *</label>
          <input
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name or Discord handle"
            className="nova-input"
          />
        </div>
        <div>
          <label className="nova-label">Email *</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="nova-input"
          />
        </div>
      </div>

      <div>
        <label className="nova-label">Topic *</label>
        <select
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="nova-input"
        >
          <option>General Support</option>
          <option>Listing Verification Appeal</option>
          <option>Security / Vulnerability Report</option>
          <option>Partnership Inquiry</option>
          <option>Data Removal Request</option>
        </select>
      </div>

      <div>
        <label className="nova-label">Message *</label>
        <textarea
          required
          minLength={15}
          maxLength={3000}
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="How can we help?"
          className="nova-input resize-y"
        />
      </div>

      {error && <p className="text-xs text-rose-300">{error}</p>}

      <div className="flex justify-end">
        <Button type="submit" isLoading={submitting}>
          Send Message
        </Button>
      </div>
    </form>
  );
}
