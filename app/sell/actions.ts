'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { displayName, getUser, isAdmin, providerOf } from '@/lib/auth';
import { BIKE_TYPES, BRANDS, CURRENCIES, MAX_PHOTOS, MAX_POSTS_PER_DAY, PAPERS, PROVINCES, provinceName, type Currency, type Papers } from '@/lib/constants';
import { bikeTitle, NO_MODEL, NO_PRICE, NO_YEAR, priceText } from '@/lib/bike';
import { normalizeLaoPhone } from '@/lib/phone';
import { buildSearchText } from '@/lib/search';
import { SUPABASE_URL } from '@/lib/supabase/config';
import { supabaseAdmin } from '@/lib/supabase/server';
import { escapeHtml, sendAdminEmail } from '@/lib/email';
import { isDistrictOf } from '@/lib/districts';
import { SITE_URL } from '@/lib/site';

export interface NewListingInput {
  brand: string; model: string; type: string; year: string; cc: string; km: string; color: string;
  papers: string; desc: string; price: string; cur: string; prov: string; district: string; phone: string;
  photos: string[];
}

const int = (v: string, max: number) => Math.min(max, Math.max(0, Math.round(Number(String(v).replace(/[^\d.]/g, '')) || 0)));
const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);

/**
 * Checks and tidies form input. No field is required: missing ones get the "not given" values from lib/bike.ts.
 * `accountPhone` is used when the number is left empty. Returns null only when a number was typed but is wrong.
 */
function cleanListing(input: NewListingInput, photoOk: (url: string) => boolean, accountPhone = '') {
  const brand = !input.brand || BRANDS.includes(input.brand) ? input.brand || '' : 'Other';
  const model = clip(input.model, 80) || NO_MODEL;
  const type = BIKE_TYPES.some((x) => x[0] === input.type) ? input.type : 'scooter';
  const year = Math.max(NO_YEAR, int(input.year, 2100));
  const cc = int(input.cc, 3000);
  const km = int(input.km, 2000000);
  const papers = (PAPERS as string[]).includes(input.papers) ? (input.papers as Papers) : 'full';
  const currency = (CURRENCIES as string[]).includes(input.cur) ? (input.cur as Currency) : 'LAK';
  const price = Math.max(NO_PRICE, int(input.price, 1e12));
  const province = PROVINCES.some((p) => p[0] === input.prov) ? input.prov : '';
  const typedPhone = clip(input.phone, 40);
  const phone = normalizeLaoPhone(typedPhone || accountPhone);
  const photos = (input.photos ?? []).filter((u) => typeof u === 'string' && photoOk(u)).slice(0, MAX_PHOTOS);

  if (typedPhone && !phone) return null;

  const color = clip(input.color, 40) || null;
  const district = isDistrictOf(province, input.district) ? input.district : null;
  return {
    phone,
    fields: {
      brand, model, type, year, cc, km, color, papers,
      description: clip(input.desc, 3000) || null,
      price, currency,
      province, district,
      photos,
      search_text: buildSearchText({ brand, model, year, cc, type, province, district, color }),
      phone_last2: phone?.slice(-2) ?? '',
    },
  };
}

export async function createListing(input: NewListingInput): Promise<{ error: 'auth' | 'invalid' | 'save' | 'limit' } | void> {
  const user = await getUser();
  if (!user) return { error: 'auth' };

  const photoPrefix = `${SUPABASE_URL}/storage/v1/object/public/bike-photos/${user.id}/`;
  const clean = cleanListing(input, (u) => u.startsWith(photoPrefix), String(user.user_metadata?.phone ?? ''));
  if (!clean) return { error: 'invalid' };
  const { phone } = clean;
  const { province, photos } = clean.fields;
  const row = {
    user_id: user.id,
    seller_name: displayName(user),
    seller_provider: providerOf(user),
    ...clean.fields,
  };

  const db = supabaseAdmin();
  // Anti-spam: at most MAX_POSTS_PER_DAY listings per account in 24 hours.
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { count: recent } = await db.from('listings').select('id', { count: 'exact', head: true })
    .eq('user_id', user.id).gte('created_at', since);
  if ((recent ?? 0) >= MAX_POSTS_PER_DAY) return { error: 'limit' };

  const { data, error } = await db.from('listings').insert(row).select('id').single();
  if (error || !data) {
    console.error('createListing', error);
    return { error: 'save' };
  }
  const id = data.id as string;
  const { error: cErr } = phone ? await db.from('listing_contacts').insert({ listing_id: id, phone }) : { error: null };
  if (cErr) {
    console.error('createListing contact', cErr);
    await db.from('listings').delete().eq('id', id);
    return { error: 'save' };
  }

  // Tell the admin. A failed email never blocks the listing.
  const site = SITE_URL;
  const subject = `ປະກາດໃໝ່: ${bikeTitle(clean.fields)}`;
  const html = `<h2>${escapeHtml(subject)}</h2>
<p><b>ລາຄາ:</b> ${escapeHtml(priceText(clean.fields) || 'ບໍ່ລະບຸ')}<br>
<b>ແຂວງ:</b> ${escapeHtml(provinceName(province, 'lo') || 'ບໍ່ລະບຸ')}<br>
<b>ຜູ້ຂາຍ:</b> ${escapeHtml(row.seller_name)} (${escapeHtml(user.email ?? '')}, ${escapeHtml(row.seller_provider)})<br>
<b>ຮູບ:</b> ${photos.length}</p>
<p><a href="${site}/bike/${id}">ເບິ່ງປະກາດ</a> · <a href="${site}/admin">ໜ້າແອັດມິນ</a></p>`;
  const mail = await sendAdminEmail(subject, html);
  await db.from('email_log').insert({ listing_id: id, subject, status: mail.status, detail: mail.detail ?? null });

  redirect(`/bike/${id}?posted=1`);
}

/** Admin only: changes any listing's details, photos and WhatsApp number. */
export async function updateListing(id: string, input: NewListingInput): Promise<{ error: 'auth' | 'invalid' | 'save' } | void> {
  const user = await getUser();
  if (!isAdmin(user)) return { error: 'auth' };
  const bucket = `${SUPABASE_URL}/storage/v1/object/public/bike-photos/`;
  const clean = cleanListing(input, (u) => u.startsWith(bucket));
  if (!clean) return { error: 'invalid' };

  const db = supabaseAdmin();
  const { data, error } = await db.from('listings').update(clean.fields).eq('id', id).select('id').single();
  if (error || !data) {
    console.error('updateListing', error);
    return { error: 'save' };
  }
  // An emptied number is removed, so buyers no longer see the old one.
  const contacts = db.from('listing_contacts');
  const { error: cErr } = clean.phone
    ? await contacts.upsert({ listing_id: id, phone: clean.phone }, { onConflict: 'listing_id' })
    : await contacts.delete().eq('listing_id', id);
  if (cErr) {
    console.error('updateListing contact', cErr);
    return { error: 'save' };
  }
  revalidatePath('/', 'layout');
  redirect(`/bike/${id}?edited=1`);
}
