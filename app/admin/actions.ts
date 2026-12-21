'use server';
import { revalidatePath } from 'next/cache';
import { getUser, isAdmin } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/server';
import { recordSale } from '@/lib/sales';

export async function setListingLive(formData: FormData) {
  if (!isAdmin(await getUser())) return;
  const id = String(formData.get('id'));
  const live = formData.get('live') === '1';
  // Showing a listing again also takes away its sold mark (the sales log keeps the record).
  await supabaseAdmin().from('listings').update(live ? { is_live: true, sold_at: null } : { is_live: false }).eq('id', id);
  revalidatePath('/admin');
}

/** Admin records a sale (for example when the seller phones in). */
export async function adminMarkSold(formData: FormData) {
  if (!isAdmin(await getUser())) return;
  await recordSale(String(formData.get('id') ?? ''), 'admin');
}
