import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { getUser } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { SignInButtons } from '@/components/SignInButtons';
import { safeNext } from '@/lib/url';

export const dynamic = 'force-dynamic';

export default async function SignIn({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { t } = await getPrefs();
  const sp = await searchParams;
  const next = safeNext(sp.next);
  if (await getUser()) redirect(next);

  return (
    <div className="panel" style={{ maxWidth: 440, margin: '24px auto', borderRadius: 18, padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h1 style={{ margin: 0, fontSize: 26 }}>{t.signinTitle}</h1>
      <p style={{ margin: '0 0 6px', color: 'var(--muted)', fontSize: 15, lineHeight: 1.6 }}>{t.signinSub}</p>
      {sp.error && <div className="alert" role="alert">{t.signinFailed}</div>}
      <SignInButtons next={next} enabled={isSupabaseConfigured()} labels={{ google: t.withGoogle, facebook: t.withFacebook, failed: t.signinFailed }} />
      <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{t.signinNote} <Link href="/privacy">{t.privacy}</Link></p>
    </div>
  );
}
