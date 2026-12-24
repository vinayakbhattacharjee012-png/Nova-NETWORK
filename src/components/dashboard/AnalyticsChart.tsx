'use client';

import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ListingAnalyticPoint } from '@/types/database';

export function AnalyticsChart({ data }: { data: ListingAnalyticPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-surface-border text-xs text-slate-400">
        No analytics events recorded yet. Data will populate automatically as users view, click,
        and upvote your approved listings.
      </div>
    );
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c5cff" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#7c5cff" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="votesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,220,0.08)" />
          <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0b1020',
              borderColor: 'rgba(124, 92, 255, 0.35)',
              borderRadius: '12px',
              fontSize: '12px',
              color: '#f8fafc',
            }}
          />
          <Area type="monotone" dataKey="views" stroke="#7c5cff" strokeWidth={2} fill="url(#viewsGrad)" />
          <Area type="monotone" dataKey="upvotes" stroke="#3b82f6" strokeWidth={2} fill="url(#votesGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
