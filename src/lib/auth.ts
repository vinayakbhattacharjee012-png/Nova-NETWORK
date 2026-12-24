import { cookies } from 'next/headers';
import { getAdminSupabase } from '@/lib/supabase/server';
import { verifyToken } from '@/lib/security';
import type { UserProfile } from '@/types/database';

export const SESSION_COOKIE_NAME = 'nova_session';
export const OAUTH_STATE_COOKIE_NAME = 'nova_oauth_state';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface SessionPayload {
  userId: string;
  discordId: string;
  [key: string]: unknown;
}

/**
 * Resolve the currently signed-in user from the HMAC-signed HTTP-only cookie,
 * always re-fetching role and ban status directly from Supabase so client-side
 * claims can never escalate privileges.
 */
export async function getCurrentUser(): Promise<UserProfile | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!raw) return null;

  const payload = verifyToken<SessionPayload>(raw);
  if (!payload?.userId) return null;

  const supabase = getAdminSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', payload.userId)
    .maybeSingle();

  if (error || !data) return null;
  if (data.is_banned) return null;
  return data as UserProfile;
}

export async function isAdminOrModerator(user: UserProfile | null): Promise<boolean> {
  return Boolean(user && (user.role === 'admin' || user.role === 'moderator'));
}

export function isAdmin(user: UserProfile | null): boolean {
  return Boolean(user && user.role === 'admin');
}

export async function writeAdminLog(params: {
  adminId: string;
  action: string;
  targetType: string;
  targetId?: string | null;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  const supabase = getAdminSupabase();
  if (!supabase) return;
  await supabase.from('admin_logs').insert({
    admin_id: params.adminId,
    action: params.action,
    target_type: params.targetType,
    target_id: params.targetId ?? null,
    metadata: params.metadata ?? {},
  });
}

export async function createNotification(params: {
  userId: string;
  title: string;
  message: string;
  kind?: 'info' | 'success' | 'warning' | 'danger';
  linkUrl?: string | null;
}): Promise<void> {
  const supabase = getAdminSupabase();
  if (!supabase) return;
  await supabase.from('notifications').insert({
    user_id: params.userId,
    title: params.title,
    message: params.message,
    kind: params.kind ?? 'info',
    link_url: params.linkUrl ?? null,
  });
}
