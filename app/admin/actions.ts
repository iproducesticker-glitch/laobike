'use server';
import { revalidatePath } from 'next/cache';
import { getUser, isAdmin } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/server';

export async function setListingLive(formData: FormData) {
  if (!isAdmin(await getUser())) return;
  const id = String(formData.get('id'));
  const live = formData.get('live') === '1';
  await supabaseAdmin().from('listings').update({ is_live: live }).eq('id', id);
  revalidatePath('/admin');
}
