import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { getUser } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { BIKE_TYPES, BRANDS, PROVINCES, yearOptions } from '@/lib/constants';
import { SellForm } from '@/components/SellForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ລົງປະກາດຂາຍລົດຈັກ' };

export default async function Sell() {
  const { lang, t } = await getPrefs();
  if (!isSupabaseConfigured()) {
    return <div className="empty" style={{ maxWidth: 560, margin: '40px auto' }}>{t.notConfigured}</div>;
  }
  const user = await getUser();
  if (!user) redirect('/signin?next=/sell');
  const L = lang === 'lo' ? 1 : 2;

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>{t.postTitle}</h1>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: 15 }}>{t.postSub}</p>
      </div>
      <SellForm
        userId={user.id}
        defaultPhone={String(user.user_metadata?.phone ?? '')}
        t={t}
        brands={BRANDS}
        types={BIKE_TYPES.map((x) => ({ v: x[0], label: x[L] }))}
        provinces={PROVINCES.map((x) => ({ v: x[0], label: x[L] }))}
        years={yearOptions()}
        lang={lang}
      />
    </div>
  );
}
