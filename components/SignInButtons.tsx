'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/browser';

export function SignInButtons({ next, labels, enabled }: { next: string; labels: { google: string; facebook: string; failed: string }; enabled: boolean }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);

  async function go(provider: 'google' | 'facebook') {
    setBusy(true);
    setErr(false);
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
    const { error } = await supabaseBrowser().auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
        scopes: provider === 'facebook' ? 'email public_profile' : undefined,
        // Always show Google's account chooser, so people can pick or switch accounts.
        queryParams: provider === 'google' ? { prompt: 'select_account' } : undefined,
      },
    });
    if (error) {
      setErr(true);
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" className="btn" disabled={!enabled || busy} onClick={() => go('google')} style={{ background: '#fff', color: 'var(--ink)', border: '1px solid var(--line-2)', minHeight: 52 }}>
        <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        {labels.google}
      </button>
      <button type="button" className="btn" disabled={!enabled || busy} onClick={() => go('facebook')} style={{ background: '#1877F2', color: '#fff', minHeight: 52 }}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" fill="#fff" /></svg>
        {labels.facebook}
      </button>
      {err && <div className="alert" role="alert">{labels.failed}</div>}
    </>
  );
}
