import { revalidatePath } from 'next/cache';
import { bikeTitle } from './bike.ts';
import { provinceName } from './constants.ts';
import { escapeHtml, sendAdminEmail } from './email.ts';
import { formatMoney } from './money.ts';
import { supabaseAdmin } from './supabase/server.ts';

/**
 * Marks a listing as sold: hides it, stamps sold_at, keeps a copy in sales_log and emails the admin.
 * When ownerId is given, only that seller's listing is touched. Returns false if nothing changed.
 */
export async function recordSale(listingId: string, by: 'seller' | 'admin', ownerId?: string): Promise<boolean> {
  if (!/^[0-9a-f-]{36}$/i.test(listingId)) return false;
  const db = supabaseAdmin();
  let q = db.from('listings').select('id,user_id,seller_name,brand,model,year,price,currency,province,reveals,created_at,sold_at').eq('id', listingId);
  if (ownerId) q = q.eq('user_id', ownerId);
  const { data: l } = await q.maybeSingle();
  if (!l || l.sold_at) return false;

  const soldAt = new Date().toISOString();
  const { error } = await db.from('listings').update({ is_live: false, sold_at: soldAt }).eq('id', l.id);
  if (error) {
    console.error('recordSale', error);
    return false;
  }
  const { error: logErr } = await db.from('sales_log').insert({
    listing_id: l.id, user_id: l.user_id, seller_name: l.seller_name, brand: l.brand, model: l.model, year: l.year,
    price: l.price, currency: l.currency, province: l.province, reveals: l.reveals, posted_at: l.created_at, sold_at: soldAt, marked_by: by,
  });
  if (logErr) console.error('recordSale log', logErr);

  const subject = `ຂາຍແລ້ວ: ${bikeTitle(l)}`;
  const days = Math.max(0, Math.round((Date.parse(soldAt) - Date.parse(l.created_at)) / 86400000));
  const html = `<h2>${escapeHtml(subject)}</h2>
<p><b>ລາຄາ:</b> ${escapeHtml(formatMoney(l.price, l.currency))}<br>
<b>ແຂວງ:</b> ${escapeHtml(provinceName(l.province, 'lo'))}<br>
<b>ຜູ້ຂາຍ:</b> ${escapeHtml(l.seller_name)}<br>
<b>ໃຊ້ເວລາຂາຍ:</b> ${days} ມື້ · ເປີດເບີ ${l.reveals} ຄັ້ງ<br>
<b>ໝາຍໂດຍ:</b> ${by === 'admin' ? 'ແອັດມິນ' : 'ຜູ້ຂາຍ'}</p>`;
  const mail = await sendAdminEmail(subject, html);
  await db.from('email_log').insert({ listing_id: l.id, subject, status: mail.status, detail: mail.detail ?? null });

  revalidatePath('/', 'layout');
  return true;
}
