import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { getUser, isAdmin } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseAdmin } from '@/lib/supabase/server';
import { BIKE_TYPES, BRANDS, PROVINCES, yearOptions } from '@/lib/constants';
import { modelText, NO_PRICE, yearText } from '@/lib/bike';
import { SellForm } from '@/components/SellForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit listing', robots: { index: false } };

export default async function EditListing({ params }: { params: Promise<{ id: string }> }) {
  const { lang, t } = await getPrefs();
  if (!isSupabaseConfigured()) return <div className="empty">{t.notConfigured}</div>;
  const { id } = await params;
  const user = await getUser();
  if (!user) redirect(`/signin?next=/admin/edit/${id}`);
  if (!isAdmin(user)) return <div className="empty">{t.adminOnly}</div>;

  const db = supabaseAdmin();
  const [{ data: l }, { data: c }] = await Promise.all([
    db.from('listings').select('brand,model,type,year,cc,km,color,papers,description,price,currency,province,district,photos').eq('id', id).maybeSingle(),
    db.from('listing_contacts').select('phone').eq('listing_id', id).maybeSingle(),
  ]);
  if (!l) {
    return (
      <div className="empty" style={{ maxWidth: 560, margin: '40px auto' }}>
        <p>{t.notFound}</p>
        <Link href="/admin" className="back-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>{t.back}</Link>
      </div>
    );
  }

  const L = lang === 'lo' ? 1 : 2;
  const years = yearOptions();
  const year = yearText(l.year);
  if (year && !years.includes(year)) years.push(year);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Link href={`/bike/${id}`} className="back-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>{t.back}</Link>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>{t.editTitle}</h1>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: 15 }}>{t.editSub}</p>
      </div>
      <SellForm
        userId={user.id}
        t={t}
        brands={BRANDS}
        types={BIKE_TYPES.map((x) => ({ v: x[0], label: x[L] }))}
        provinces={PROVINCES.map((x) => ({ v: x[0], label: x[L] }))}
        years={years}
        lang={lang}
        editId={id}
        initial={{
          brand: l.brand, model: modelText(l.model), type: l.type, year, cc: l.cc ? String(l.cc) : '', km: l.km ? String(l.km) : '',
          color: l.color ?? '', papers: l.papers, desc: l.description ?? '', price: l.price > NO_PRICE ? String(l.price) : '', cur: l.currency,
          prov: l.province, district: l.district ?? '', phone: c?.phone ?? '', photos: l.photos ?? [],
        }}
      />
    </div>
  );
}
