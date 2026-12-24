import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'purple' | 'blue' | 'success' | 'warning' | 'danger' | 'neutral';

const badgeStyles: Record<BadgeVariant, string> = {
  default: 'bg-navy-800/90 text-slate-300 border-surface-border',
  purple: 'bg-nova-purple/15 text-nova-violet border-nova-purple/30',
  blue: 'bg-nova-blue/15 text-blue-300 border-nova-blue/30',
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  danger: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  neutral: 'bg-slate-800/80 text-slate-400 border-slate-700/60',
};

export function Badge({
  variant = 'default',
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide',
        badgeStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
