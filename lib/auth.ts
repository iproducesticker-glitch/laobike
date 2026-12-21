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

export function isAdmin(user: User | null): boolean {
  return !!user?.email && adminEmails().includes(user.email.toLowerCase());
}

export function displayName(user: User): string {
  const m = user.user_metadata ?? {};
  return String(m.full_name || m.name || (user.email ?? '').split('@')[0] || 'LaoBike user').slice(0, 60);
}

export function providerOf(user: User): string {
  return String(user.app_metadata?.provider ?? 'google');
}
