import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { getUser, isAdmin } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseAdmin } from '@/lib/supabase/server';
import { FREE_LISTING_LIMIT, provinceName, type Currency } from '@/lib/constants';
import { formatMoney } from '@/lib/money';
import { timeAgo } from '@/lib/i18n';
import { MailIcon } from '@/components/Icons';
import { ConfirmSubmit } from '@/components/ConfirmSubmit';
import { adminMarkSold, setListingLive } from './actions';
import { deleteFeedback } from '@/app/actions/feedback';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false } };

interface Row { id: string; brand: string; model: string; year: number; seller_name: string; province: string; price: number; currency: Currency; reveals: number; is_live: boolean; created_at: string; user_id: string; sold_at: string | null }
interface Sale { id: number; listing_id: string | null; seller_name: string; brand: string; model: string; year: number; price: number; currency: Currency; province: string; reveals: number; posted_at: string; sold_at: string; marked_by: string }
interface Feedback { id: number; message: string; contact: string | null; page: string | null; user_email: string | null; created_at: string }
interface Mail { id: number; subject: string; status: string; created_at: string }

export default async function Admin() {
  const { lang, t } = await getPrefs();
  if (!isSupabaseConfigured()) return <div className="empty">{t.notConfigured}</div>;
  const user = await getUser();
  if (!user) redirect('/signin?next=/admin');
  if (!isAdmin(user)) return <div className="empty">{t.adminOnly}</div>;

  const db = supabaseAdmin();
  const since = new Date(Date.now() - 86400000).toISOString();
  const [rowsRes, liveRes, newRes, mailRes, fbRes, salesRes] = await Promise.all([
    db.from('listings').select('id,brand,model,year,seller_name,province,price,currency,reveals,is_live,created_at,user_id,sold_at').order('created_at', { ascending: false }).limit(200),
    db.from('listings').select('id', { count: 'exact', head: true }).eq('is_live', true),
    db.from('listings').select('id', { count: 'exact', head: true }).gte('created_at', since),
    db.from('email_log').select('id,subject,status,created_at').order('created_at', { ascending: false }).limit(10),
    db.from('feedback').select('id,message,contact,page,user_email,created_at').order('created_at', { ascending: false }).limit(50),
    db.from('sales_log').select('*').order('sold_at', { ascending: false }).limit(100),
  ]);
  const sales = (salesRes.data ?? []) as Sale[];
  const feedback = (fbRes.data ?? []) as Feedback[];
  const rows = (rowsRes.data ?? []) as Row[];
  const mails = (mailRes.data ?? []) as Mail[];
  const live = liveRes.count ?? 0;
  const totalReveals = rows.reduce((a, r) => a + r.reveals, 0);
  const sellers = new Set(rows.map((r) => r.user_id)).size;
  const pct = Math.min(100, (live / FREE_LISTING_LIMIT) * 100);
  const mailStatus = (s: string) => (s === 'sent' ? t.emailSent : s === 'failed' ? t.emailFailed : t.emailSkipped);

  const stats = [
    { k: t.statListings, v: live, note: `/ ${FREE_LISTING_LIMIT.toLocaleString('en-US')}` },
    { k: t.statReveals, v: totalReveals, note: t.reveals },
    { k: t.statNew, v: newRes.count ?? 0, note: '' },
    { k: t.statUsers, v: sellers, note: 'Google · Facebook' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 28 }}>{t.adminTitle}</h1>
        <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 14 }}>{t.adminSub}</p>
      </div>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.k} className="panel stat"><span>{s.k}</span><b>{s.v.toLocaleString('en-US')}</b><span style={{ fontSize: 12 }}>{s.note}</span></div>
        ))}
      </div>
      <section className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 14 }}>
          <strong>{t.feeProgress}</strong><span style={{ color: 'var(--muted)' }}>{live.toLocaleString('en-US')} / {FREE_LISTING_LIMIT.toLocaleString('en-US')}</span>
        </div>
        <div style={{ height: 12, background: '#E9EDF0', borderRadius: 6, overflow: 'hidden' }}><div style={{ height: '100%', width: pct + '%', background: 'var(--brand)' }} /></div>
      </section>
      <section className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 17 }}>✅ {t.soldBox} <span style={{ color: 'var(--muted)', fontWeight: 500, fontSize: 14 }}>{sales.length}</span></h2>
        {salesRes.error ? (
          <p className="alert" style={{ margin: 0 }}>Run the latest <code>supabase/schema.sql</code> in the Supabase SQL Editor to turn on the sold bikes record.</p>
        ) : sales.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>{t.soldEmpty}</p>
        ) : (
          <div style={{ overflowX: 'auto', margin: '0 -20px' }}>
            <table>
              <thead><tr><th scope="col">{t.listing}</th><th scope="col">{t.price}</th><th scope="col">{t.seller}</th><th scope="col">{t.province}</th><th scope="col">{t.reveals}</th><th scope="col">{t.statSold}</th></tr></thead>
              <tbody>
                {sales.map((x) => {
                  const days = Math.max(0, Math.round((Date.parse(x.sold_at) - Date.parse(x.posted_at)) / 86400000));
                  return (
                    <tr key={x.id}>
                      <td>{x.listing_id ? <Link href={`/admin/edit/${x.listing_id}`} style={{ fontWeight: 600 }}>{x.brand} {x.model} {x.year}</Link> : <b>{x.brand} {x.model} {x.year}</b>}</td>
                      <td>{formatMoney(x.price, x.currency)}</td>
                      <td>{x.seller_name}</td>
                      <td>{provinceName(x.province, lang)}</td>
                      <td>{x.reveals}</td>
                      <td>{new Date(x.sold_at).toLocaleDateString('en-GB', { timeZone: 'Asia/Vientiane' })}<br /><span style={{ fontSize: 12, color: 'var(--muted)' }}>{t.soldIn} {days} {t.days} · {x.marked_by === 'admin' ? t.byAdmin : t.bySeller}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 17 }}>💬 {t.fbBox} <span style={{ color: 'var(--muted)', fontWeight: 500, fontSize: 14 }}>{feedback.length}</span></h2>
        {fbRes.error ? (
          <p className="alert" style={{ margin: 0 }}>Run the latest <code>supabase/schema.sql</code> in the Supabase SQL Editor to turn on the feedback box.</p>
        ) : feedback.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>{t.fbEmpty}</p>
        ) : feedback.map((f) => (
          <div key={f.id} className="fb-item">
            <p style={{ margin: 0, fontSize: 15, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{f.message}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12, color: 'var(--muted)', overflowWrap: 'anywhere' }}>
                {timeAgo(t, lang, f.created_at)}{f.contact ? ` · ${f.contact}` : ''}{f.user_email ? ` · ${f.user_email}` : ''}{f.page ? ` · ${f.page}` : ''}
              </span>
              <form action={deleteFeedback}>
                <input type="hidden" name="id" value={f.id} />
                <button type="submit" className="small-btn">{t.fbDelete}</button>
              </form>
            </div>
          </div>
        ))}
      </section>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'flex-start' }}>
        <section className="panel" style={{ flex: '999 1 600px', minWidth: 0, padding: '18px 0 6px' }}>
          <h2 style={{ margin: '0 20px 10px', fontSize: 17 }}>{t.allListings}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th scope="col">{t.listing}</th><th scope="col">{t.seller}</th><th scope="col">{t.province}</th><th scope="col">{t.price}</th><th scope="col">{t.reveals}</th><th scope="col">{t.status}</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td><Link href={`/bike/${r.id}`} style={{ fontWeight: 600 }}>{r.brand} {r.model} {r.year}</Link><br /><span style={{ fontSize: 12, color: 'var(--muted)' }}>{timeAgo(t, lang, r.created_at)}</span></td>
                    <td>{r.seller_name}</td>
                    <td>{provinceName(r.province, lang)}</td>
                    <td>{formatMoney(r.price, r.currency)}</td>
                    <td><strong style={{ fontSize: 16 }}>{r.reveals}</strong></td>
                    <td><span className={`status ${r.sold_at ? 'status-sold' : r.is_live ? 'status-live' : 'status-hidden'}`}>{r.sold_at ? t.statusSold : r.is_live ? t.live : t.hidden}</span></td>
                    <td style={{ display: 'flex', gap: 6 }}>
                      <Link href={`/admin/edit/${r.id}`} className="small-btn" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', color: 'var(--ink)' }}>{t.edit}</Link>
                      {!r.sold_at && (
                        <form action={adminMarkSold}>
                          <input type="hidden" name="id" value={r.id} />
                          <ConfirmSubmit label={t.markSold} confirm={t.confirmSold} className="small-btn" />
                        </form>
                      )}
                      <form action={setListingLive}>
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="live" value={r.is_live ? '0' : '1'} />
                        <button type="submit" className="small-btn">{r.is_live ? t.hide : t.show}</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel" style={{ flex: '1 1 280px', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}><MailIcon />{t.emailLog}</h2>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>{t.emailLogSub}</p>
          {mails.map((m) => (
            <div key={m.id} style={{ border: '1px solid var(--line)', borderRadius: 10, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{m.subject}</span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{timeAgo(t, lang, m.created_at)} · {mailStatus(m.status)}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
