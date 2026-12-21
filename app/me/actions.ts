'use server';
import { revalidatePath } from 'next/cache';
import { getUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/server';
import { recordSale } from '@/lib/sales';

/** Removes the seller's own listing (sold or withdrawn) together with its photos in Storage. */
export async function deleteMyListing(formData: FormData) {
  const user = await getUser();
  if (!user) return;
  const id = String(formData.get('id') ?? '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const db = supabaseAdmin();
  const { data } = await db.from('listings').select('id, photos').eq('id', id).eq('user_id', user.id).maybeSingle();
  if (!data) return;
  const marker = '/storage/v1/object/public/bike-photos/';
  const paths = ((data.photos as string[]) ?? [])
    .map((u) => (u.includes(marker) ? decodeURIComponent(u.split(marker)[1]) : ''))
    .filter((p) => p.startsWith(`${user.id}/`))
    .flatMap((p) => (p.endsWith('.jpg') ? [p, p.slice(0, -4) + '_t.jpg'] : [p]));
  if (paths.length) await db.storage.from('bike-photos').remove(paths);
  await db.from('listings').delete().eq('id', id).eq('user_id', user.id);
  revalidatePath('/me');
  revalidatePath('/');
}

/** The seller says the bike is sold: it is hidden and recorded for the admin. */
export async function markMySold(formData: FormData) {
  const user = await getUser();
  if (!user) return;
  await recordSale(String(formData.get('id') ?? ''), 'seller', user.id);
}
