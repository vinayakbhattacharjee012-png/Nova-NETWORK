import React from 'react';
import Link from 'next/link';
import { Info, Sparkles, AlertTriangle } from 'lucide-react';
import type { Announcement } from '@/types/database';
import { safeExternalUrl } from '@/lib/utils';

export function AnnouncementBanner({ announcement }: { announcement: Announcement | null }) {
  if (!announcement) return null;

  const isWarning = announcement.severity === 'warning';
  const isFeature = announcement.severity === 'feature';
  const safeLink = safeExternalUrl(announcement.link_url);

  return (
    <div
      className={
        isWarning
          ? 'border-b border-amber-500/25 bg-amber-500/10 text-amber-200'
          : isFeature
            ? 'border-b border-nova-purple/25 bg-nova-purple/10 text-nova-violet'
            : 'border-b border-nova-blue/20 bg-nova-blue/10 text-blue-200'
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-4 py-2 text-xs font-medium sm:px-6">
        {isWarning ? (
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        ) : isFeature ? (
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
        ) : (
          <Info className="h-3.5 w-3.5 shrink-0" />
        )}
        <span className="truncate">
          <strong className="font-semibold text-white">{announcement.title}:</strong>{' '}
          {announcement.message}
        </span>
        {safeLink && (
          <Link
            href={safeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 underline underline-offset-2 hover:text-white"
          >
            Learn more
          </Link>
        )}
      </div>
    </div>
  );
}
