import { cache } from 'react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured } from './supabase/config.ts';
import { supabaseServer } from './supabase/server.ts';

/** The signed-in user. Cached per request, so the layout and the page share one call to Supabase. */
export const getUser = cache(async (): Promise<User | null> => {
  if (!isSupabaseConfigured()) return null;
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
});

export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/** Admins must have signed in with Google at least once, so an admin email registered with a password is not enough. */
export function isAdmin(user: User | null): boolean {
  return !!user?.email && hasGoogle(user) && adminEmails().includes(user.email.toLowerCase());
}

export function hasGoogle(user: User): boolean {
  const all = user.app_metadata?.providers;
  return Array.isArray(all) ? all.includes('google') : providerOf(user) === 'google';
}

export function displayName(user: User): string {
  const m = user.user_metadata ?? {};
  return String(m.full_name || m.name || (user.email ?? '').split('@')[0] || 'LaoBike user').slice(0, 60);
}

export function providerOf(user: User): string {
  return String(user.app_metadata?.provider ?? 'google');
}
