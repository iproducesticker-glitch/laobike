import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { displayName, getUser, hasGoogle, isAdmin } from '@/lib/auth';
import { setLanguage } from '../actions/prefs';
import { deleteMyListing, markMySold } from './actions';
import { ConfirmSubmit } from '@/components/ConfirmSubmit';
import { Thumb } from '@/components/Photo';
import { bikeTitle } from '@/lib/bike';
import { formatMoney } from '@/lib/money';
import { normalizeLaoPhone, prettyPhone } from '@/lib/phone';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseServer } from '@/lib/supabase/server';
import type { Currency } from '@/lib/constants';

type Mine = { id: string; brand: string; model: string; year: number; price: number; currency: Currency; photos: string[]; is_live: boolean; reveals: number; sold_at: string | null };

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Account' };

export default async function Me() {
  const { lang, t } = await getPrefs();
  const user = await getUser();
  if (!user) redirect('/signin?next=/me');
  const name = displayName(user);
  const avatar = user.user_metadata?.avatar_url as string | undefined;
  const phone = normalizeLaoPhone(user.user_metadata?.phone ?? '');
  let mine: Mine[] = [];
  if (isSupabaseConfigured()) {
    const db = await supabaseServer();
    const { data } = await db.from('listings').select('id, brand, model, year, price, currency, photos, is_live, reveals, sold_at')
      .eq('user_id', user.id).order('created_at', { ascending: false }).limit(50);
    mine = (data as Mine[]) ?? [];
  }

  return (
    <div style={{ maxWidth: 520, margin: '8px auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h1 style={{ margin: 0, fontSize: 24 }}>{t.accountTitle}</h1>
      <section className="panel" style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
        <span className="avatar" style={{ width: 60, height: 60, fontSize: 24 }}>
          {avatar ? <img src={avatar} alt="" referrerPolicy="no-referrer" /> : name.slice(0, 1).toUpperCase()}
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          <b style={{ fontSize: 18 }}>{name}</b>
          <span style={{ fontSize: 13, color: 'var(--muted)', overflowWrap: 'anywhere' }}>{user.email}</span>
          {phone && <span style={{ fontSize: 13, color: 'var(--muted)' }}>{prettyPhone(phone)}</span>}
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t.signedInWith} {hasGoogle(user) ? 'Google' : 'email'}</span>
        </div>
      </section>
      <section className="panel" style={{ padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <b>{t.language}</b>
        <form action={setLanguage} className="seg" role="group" aria-label={t.language}>
          <button type="submit" name="lang" value="lo" aria-pressed={lang === 'lo'}>ລາວ</button>
          <button type="submit" name="lang" value="en" aria-pressed={lang === 'en'}>EN</button>
        </form>
      </section>
      <section className="panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <b>{t.myListings} ({mine.length})</b>
        {mine.length === 0 && <span style={{ color: 'var(--muted)', fontSize: 14 }}>{t.noMyListings}</span>}
        {mine.map((m) => (
          <div key={m.id} className="mine-row">
            <Link href={`/bike/${m.id}`} className="mine-link">
              {m.photos?.[0] ? <Thumb src={m.photos[0]} className="mine-thumb" /> : <span className="mine-thumb" />}
              <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <b className="mine-title">{bikeTitle(m)}</b>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                  {formatMoney(m.price, m.currency)} · {m.sold_at ? t.statusSold : m.is_live ? t.statusLive : t.statusHidden} · WhatsApp {m.reveals}
                </span>
              </span>
            </Link>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              {!m.sold_at && (
                <form action={markMySold}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmSubmit label={t.markSold} confirm={t.confirmSold} className="btn btn-primary" style={{ minHeight: 38, padding: '0 12px', fontSize: 13 }} />
                </form>
              )}
              <form action={deleteMyListing}>
                <input type="hidden" name="id" value={m.id} />
                <ConfirmSubmit label={t.deleteListing} confirm={t.confirmDelete} className="btn btn-ghost" style={{ minHeight: 38, padding: '0 12px', fontSize: 13, color: '#B42318' }} />
              </form>
            </div>
          </div>
        ))}
      </section>
      <Link href="/sell" className="btn btn-primary" style={{ borderRadius: 999, minHeight: 50 }}>{t.postFree}</Link>
      <Link href="/saved" className="btn btn-ghost" style={{ borderRadius: 999, minHeight: 50 }}>{t.savedTitle}</Link>
      {isAdmin(user) && <Link href="/admin" className="btn btn-ghost" style={{ borderRadius: 999, minHeight: 50 }}>{t.admin}</Link>}
      <form action="/auth/signout" method="post">
        <button type="submit" className="btn btn-ghost" style={{ borderRadius: 999, minHeight: 50, width: '100%', color: '#B42318' }}>{t.signout}</button>
      </form>
    </div>
  );
}
