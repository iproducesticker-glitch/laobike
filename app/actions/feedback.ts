'use server';
import { createHash } from 'node:crypto';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { getUser, isAdmin } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseAdmin } from '@/lib/supabase/server';

const MAX_PER_HOUR = 5;

/** Saves a visitor's comment for the admin. Anyone can send; at most 5 an hour from one connection. */
export async function sendFeedback(input: { message: string; contact: string; page: string }): Promise<{ ok: true } | { error: 'empty' | 'limit' | 'save' }> {
  const message = String(input.message ?? '').trim().slice(0, 2000);
  if (!message) return { error: 'empty' };
  if (!isSupabaseConfigured()) return { error: 'save' };

  const h = await headers();
  const ip = (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown';
  const ipHash = createHash('sha256').update(`${process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'laobike'}|fb|${ip}`).digest('hex').slice(0, 32);

  const db = supabaseAdmin();
  const since = new Date(Date.now() - 3600 * 1000).toISOString();
  const { count } = await db.from('feedback').select('id', { count: 'exact', head: true }).eq('ip_hash', ipHash).gte('created_at', since);
  if ((count ?? 0) >= MAX_PER_HOUR) return { error: 'limit' };

  const user = await getUser();
  const { error } = await db.from('feedback').insert({
    message,
    contact: String(input.contact ?? '').trim().slice(0, 120) || null,
    page: String(input.page ?? '').slice(0, 200) || null,
    user_id: user?.id ?? null,
    user_email: user?.email ?? null,
    ip_hash: ipHash,
  });
  if (error) {
    console.error('sendFeedback', error);
    return { error: 'save' };
  }
  revalidatePath('/admin');
  return { ok: true };
}

/** Admin only: removes a comment from the admin box. */
export async function deleteFeedback(formData: FormData) {
  if (!isAdmin(await getUser())) return;
  const id = Number(formData.get('id'));
  if (!Number.isFinite(id)) return;
  await supabaseAdmin().from('feedback').delete().eq('id', id);
  revalidatePath('/admin');
}
