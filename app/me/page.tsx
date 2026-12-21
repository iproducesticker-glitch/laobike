import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { displayName, getUser, isAdmin, providerOf } from '@/lib/auth';
import { setLanguage } from '../actions/prefs';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Account' };

export default async function Me() {
  const { lang, t } = await getPrefs();
  const user = await getUser();
  if (!user) redirect('/signin?next=/me');
  const name = displayName(user);
  const avatar = user.user_metadata?.avatar_url as string | undefined;
  const provider = providerOf(user) === 'facebook' ? 'Facebook' : 'Google';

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
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t.signedInWith} {provider}</span>
        </div>
      </section>
      <section className="panel" style={{ padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <b>{t.language}</b>
        <form action={setLanguage} className="seg" role="group" aria-label={t.language}>
          <button type="submit" name="lang" value="lo" aria-pressed={lang === 'lo'}>ລາວ</button>
          <button type="submit" name="lang" value="en" aria-pressed={lang === 'en'}>EN</button>
        </form>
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
