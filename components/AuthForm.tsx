'use client';
import { useRef, useState } from 'react';
import { requestResetCode, requestSignupCode, type CodeResult } from '@/app/signin/actions';
import { cleanEmail, cleanProfile, passwordProblem } from '@/lib/account';
import type { T } from '@/lib/i18n';
import { supabaseBrowser } from '@/lib/supabase/browser';
import { PasswordEye } from './Icons';

type Mode = 'signin' | 'signup' | 'signupCode' | 'forgot' | 'resetCode';

/** Email and password: sign in, sign up, and forgotten password. `children` is the Google button. */
export function AuthForm({ next, t, startMode, children }: { next: string; t: T; startMode: 'signin' | 'signup'; children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(startMode);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', again: '', code: '' });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  // The code works once. If saving the password fails after it, a retry must not send the code again.
  const codeAccepted = useRef(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function go(to: Mode, message = '') {
    setMode(to);
    setError('');
    setInfo(message);
    setForm((f) => ({ ...f, code: '', ...(to === 'signin' || to === 'forgot' ? { password: '', again: '' } : {}) }));
    codeAccepted.current = false;
  }

  const codeErrors: Record<Extract<CodeResult, { error: string }>['error'], string> = {
    invalid: t.authInvalid, exists: t.emailExists, weak: t.pwWeak, limit: t.codeLimit, mail: t.mailFailed, save: t.error,
  };

  function passwordError(): string {
    const p = passwordProblem(form.password, form.again);
    return p === 'short' ? t.pwShort : p === 'long' ? t.pwLong : p === 'mismatch' ? t.pwMismatch : '';
  }

  async function signIn() {
    const { error: e } = await supabaseBrowser().auth.signInWithPassword({ email: form.email.trim(), password: form.password });
    if (!e) return done();
    if (e.code === 'email_not_confirmed') return go('signup', t.notConfirmedYet);
    setError(e.code === 'invalid_credentials' ? t.badLogin : e.status === 429 ? t.codeLimit : t.signinFailed);
  }

  async function sendSignupCode() {
    const p = cleanProfile(form);
    if ('bad' in p) return setError({ name: t.needName, email: t.needEmail, phone: t.needPhone }[p.bad]);
    const pw = passwordError();
    if (pw) return setError(pw);
    const r = await requestSignupCode(form);
    if ('error' in r) return setError(codeErrors[r.error]);
    go('signupCode', t.codeSent);
  }

  async function sendResetCode() {
    if (!cleanEmail(form.email)) return setError(t.needEmail);
    const r = await requestResetCode(form.email);
    if ('error' in r) return setError(codeErrors[r.error]);
    go('resetCode', t.resetSent);
  }

  async function finish(type: 'signup' | 'recovery') {
    const pw = passwordError();
    if (pw) return setError(pw);
    const auth = supabaseBrowser().auth;
    if (!codeAccepted.current) {
      const { error: e } = await auth.verifyOtp({ email: cleanEmail(form.email) ?? '', token: form.code.replace(/\D/g, ''), type });
      if (e) return setError(e.status === 429 ? t.codeLimit : e.code === 'otp_expired' ? t.badCode : t.error);
      codeAccepted.current = true;
    }
    // Always set the password typed here. If someone else tried to register this email first,
    // the unconfirmed account could still hold their password.
    const p = cleanProfile(form);
    const { error: e } = await auth.updateUser({
      password: form.password,
      ...(type === 'signup' && !('bad' in p) ? { data: { full_name: p.name, phone: p.phone } } : {}),
    });
    if (e && e.code !== 'same_password') return setError(e.code === 'weak_password' ? t.pwWeak : t.error);
    done();
  }

  /** A full page load, so the header and the page both see the new session. */
  function done() {
    window.location.assign(next);
  }

  async function run(job: () => Promise<void>) {
    setBusy(true);
    setError('');
    setInfo('');
    try {
      await job();
    } catch (e) {
      console.error(e);
      setError(t.error);
    }
    setBusy(false);
  }

  const jobs: Record<Mode, () => Promise<void>> = {
    signin: signIn, signup: sendSignupCode, signupCode: () => finish('signup'), forgot: sendResetCode, resetCode: () => finish('recovery'),
  };
  const heads: Record<Mode, [title: string, sub: string, button: string]> = {
    signin: [t.signinTitle, t.signinSub, t.signin],
    signup: [t.signupTitle, t.signupSub, t.signupBtn],
    signupCode: [t.codeTitle, form.email.trim(), t.codeBtn],
    forgot: [t.forgotTitle, t.forgotSub, t.forgotBtn],
    resetCode: [t.resetTitle, form.email.trim(), t.resetBtn],
  };
  const [title, sub, button] = heads[mode];
  const isCode = mode === 'signupCode' || mode === 'resetCode';

  const password = (k: 'password' | 'again', label: string, autoComplete: string, hint?: string) => (
    <label className="lb">{label} *
      <span className="pw">
        <input className="f" type={show ? 'text' : 'password'} name={k} required autoComplete={autoComplete} placeholder={hint} value={form[k]} onChange={set(k)} />
        <button type="button" aria-label={show ? t.hidePw : t.showPw} aria-pressed={show} onClick={() => setShow((s) => !s)}><PasswordEye off={show} /></button>
      </span>
    </label>
  );

  return (
    <>
      <h1 style={{ margin: 0, fontSize: 26 }}>{title}</h1>
      <p style={{ margin: 0, color: 'var(--muted)', fontSize: 15, lineHeight: 1.6, overflowWrap: 'anywhere' }}>{sub}</p>
      {info && <div className="notice" role="status">{info}</div>}
      {/* The key gives each step fresh inputs, so browsers do not mix up saved passwords and codes. */}
      <form key={mode} className="auth" noValidate onSubmit={(e) => { e.preventDefault(); if (!busy) run(jobs[mode]); }}>
        {mode === 'signup' && (
          <label className="lb">{t.fullName} *<input className="f" name="name" required maxLength={60} autoComplete="name" placeholder={t.namePh} value={form.name} onChange={set('name')} /></label>
        )}
        {!isCode && (
          <label className="lb">Email *<input className="f" type="email" name="email" required inputMode="email" autoCapitalize="none" autoComplete="username" placeholder="you@example.com" value={form.email} onChange={set('email')} /></label>
        )}
        {mode === 'signup' && (
          <label className="lb">{t.phoneLabel} *
            <span style={{ display: 'flex', gap: 8 }}>
              <span className="f" style={{ width: 'auto', display: 'flex', alignItems: 'center', background: 'var(--bg)' }}>+856</span>
              <input className="f" type="tel" name="phone" required inputMode="tel" autoComplete="tel" placeholder="20 XXXX XXXX" value={form.phone} onChange={set('phone')} />
            </span>
          </label>
        )}
        {isCode && (
          <label className="lb">{t.codeLabel} *<input className="f code" name="code" required inputMode="numeric" autoComplete="one-time-code" maxLength={12} value={form.code} onChange={set('code')} /></label>
        )}
        {mode === 'signin' && password('password', t.password, 'current-password')}
        {(mode === 'signup' || mode === 'resetCode') && password('password', mode === 'signup' ? t.password : t.newPassword, 'new-password', t.pwHint)}
        {(mode === 'signup' || mode === 'resetCode') && password('again', t.passwordAgain, 'new-password', t.pwAgainHint)}
        {mode === 'signin' && <button type="button" className="link-btn" style={{ alignSelf: 'flex-end' }} onClick={() => go('forgot')}>{t.forgot}</button>}
        {error && <div className="alert" role="alert">{error}</div>}
        <button type="submit" className="btn btn-primary" disabled={busy} style={{ minHeight: 52 }}>{busy ? t.wait : button}</button>
      </form>
      {isCode && (
        <button type="button" className="link-btn" disabled={busy} onClick={() => run(mode === 'signupCode' ? sendSignupCode : sendResetCode)}>{t.resend}</button>
      )}
      {(mode === 'signin' || mode === 'signup') && (
        <>
          <div className="or"><span>{t.or}</span></div>
          {children}
        </>
      )}
      <p style={{ margin: 0, textAlign: 'center', fontSize: 15, color: 'var(--muted)' }}>
        {mode === 'signin' ? (
          <>{t.noAccount} <button type="button" className="link-btn" onClick={() => go('signup')}>{t.signupBtn}</button></>
        ) : mode === 'signupCode' ? (
          <button type="button" className="link-btn" onClick={() => go('signup')}>{t.editDetails}</button>
        ) : (
          <>{mode === 'signup' && t.haveAccount} <button type="button" className="link-btn" onClick={() => go('signin')}>{t.signin}</button></>
        )}
      </p>
    </>
  );
}
