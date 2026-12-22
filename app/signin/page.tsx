import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { getUser } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { canEmailUsers } from '@/lib/email';
import { AuthForm } from '@/components/AuthForm';
import { SignInButtons } from '@/components/SignInButtons';
import { safeNext } from '@/lib/url';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ເຂົ້າສູ່ລະບົບ', robots: { index: false } };

export default async function SignIn({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { t } = await getPrefs();
  const sp = await searchParams;
  const next = safeNext(sp.next);
  if (await getUser()) redirect(next);

  const google = <SignInButtons next={next} enabled={isSupabaseConfigured()} labels={{ google: t.withGoogle, failed: t.signinFailed }} />;

  return (
    <div className="panel" style={{ maxWidth: 440, margin: '24px auto', borderRadius: 18, padding: 'clamp(20px, 6vw, 32px)', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {sp.error && <div className="alert" role="alert">{t.signinFailed}</div>}
      {isSupabaseConfigured() && canEmailUsers() ? (
        <AuthForm next={next} t={t} startMode={sp.mode === 'signup' ? 'signup' : 'signin'}>{google}</AuthForm>
      ) : (
        <>
          <h1 style={{ margin: 0, fontSize: 26 }}>{t.signinTitle}</h1>
          <p style={{ margin: '0 0 6px', color: 'var(--muted)', fontSize: 15, lineHeight: 1.6 }}>{t.signinSub}</p>
          {google}
        </>
      )}
      <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{t.signinNote}</p>
    </div>
  );
}
