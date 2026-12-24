import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/env';

let adminClient: SupabaseClient | null = null;
let publicClient: SupabaseClient | null = null;

/**
 * Public read-only client respecting Supabase RLS policies.
 * Returns null if Supabase environment variables are not configured.
 */
export function getPublicSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!publicClient) {
    publicClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );
  }
  return publicClient;
}

/**
 * Server-only privileged client using SUPABASE_SERVICE_ROLE_KEY.
 * MUST only be called from Next.js server components or API routes
 * after explicit session & RBAC checks. Never imported by client components.
 */
export function getAdminSupabase(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured()) return null;
  if (!adminClient) {
    adminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );
  }
  return adminClient;
}
