'use server';
import { cleanEmail, cleanProfile, passwordProblem } from '@/lib/account';
import { clientIpHash, limitHash } from '@/lib/client-ip';
import { canEmailUsers, escapeHtml, sendEmail } from '@/lib/email';
import { getPrefs } from '@/lib/prefs';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseAdmin } from '@/lib/supabase/server';

const MAX_PER_EMAIL_HOUR = 5;
// Mobile operators put many people behind one address, so this is looser than the per-email limit.
const MAX_PER_IP_HOUR = 20;

export type CodeResult = { ok: true } | { error: 'invalid' | 'exists' | 'weak' | 'limit' | 'mail' | 'save' };

/** Counts this request, and says whether the email or the connection has asked for too many codes. */
async function checkLimit(kind: 'signup' | 'reset', email: string): Promise<'ok' | 'limit' | 'save'> {
  const db = supabaseAdmin();
  const email_hash = limitHash('auth-email', email);
  const ip_hash = await clientIpHash('auth-ip');
  const since = new Date(Date.now() - 3600 * 1000).toISOString();
  const recent = (col: 'email_hash' | 'ip_hash', v: string) =>
    db.from('auth_codes').select('id', { count: 'exact' }).eq(col, v).gte('created_at', since).limit(1);
  const [byEmail, byIp] = await Promise.all([recent('email_hash', email_hash), recent('ip_hash', ip_hash)]);
  const failed = byEmail.error ?? byIp.error;
  if (failed) {
    console.error('auth code limit', failed);
    return 'save';
  }
  if ((byEmail.count ?? 0) >= MAX_PER_EMAIL_HOUR || (byIp.count ?? 0) >= MAX_PER_IP_HOUR) return 'limit';
  const { error } = await db.from('auth_codes').insert({ kind, email_hash, ip_hash });
  if (error) {
    console.error('auth code log', error);
    return 'save';
  }
  return 'ok';
}

async function sendCode(email: string, code: string, title: 'codeMailSignup' | 'codeMailReset'): Promise<CodeResult> {
  const { t } = await getPrefs();
  const html = `<div style="font-family:sans-serif;max-width:440px;margin:0 auto;padding:24px;color:#101828">
<h2 style="margin:0 0 12px;color:#0A5CFF">LaoBike.LA</h2>
<p style="font-size:16px;line-height:1.6">${escapeHtml(t[title])}</p>
<p style="font-size:34px;font-weight:700;letter-spacing:6px;margin:20px 0">${escapeHtml(code)}</p>
<p style="font-size:14px;line-height:1.6;color:#5B6476">${escapeHtml(t.codeMailNote)}</p></div>`;
  const mail = await sendEmail([email], `${code} · ${t[title]}`, html);
  if (mail.status === 'sent') return { ok: true };
  console.error('auth code email', mail.status, mail.detail);
  return { error: 'mail' };
}

/**
 * Creates the account, still unconfirmed, and emails a code. The account works only after the code is entered.
 * We send the email ourselves because Supabase's built-in sender only delivers to the project's own team.
 */
export async function requestSignupCode(input: { name: string; email: string; phone: string; password: string; again: string }): Promise<CodeResult> {
  if (!isSupabaseConfigured() || !canEmailUsers()) return { error: 'mail' };
  const p = cleanProfile(input);
  const password = String(input.password ?? '');
  if ('bad' in p || passwordProblem(password, String(input.again ?? ''))) return { error: 'invalid' };

  const limit = await checkLimit('signup', p.email);
  if (limit !== 'ok') return { error: limit };

  const { data, error } = await supabaseAdmin().auth.admin.generateLink({
    type: 'signup', email: p.email, password, options: { data: { full_name: p.name, phone: p.phone } },
  });
  if (error || !data.properties) {
    if (error?.code === 'email_exists' || error?.code === 'user_already_exists') return { error: 'exists' };
    if (error?.code === 'weak_password') return { error: 'weak' };
    if (error?.code === 'email_address_invalid' || error?.code === 'validation_failed') return { error: 'invalid' };
    console.error('requestSignupCode', error);
    return { error: 'save' };
  }
  return sendCode(p.email, data.properties.email_otp, 'codeMailSignup');
}

/** Emails a code for choosing a new password. Unknown emails get the same answer as known ones. */
export async function requestResetCode(emailInput: string): Promise<CodeResult> {
  if (!isSupabaseConfigured() || !canEmailUsers()) return { error: 'mail' };
  const email = cleanEmail(emailInput);
  if (!email) return { error: 'invalid' };

  const limit = await checkLimit('reset', email);
  if (limit !== 'ok') return { error: limit };

  const { data, error } = await supabaseAdmin().auth.admin.generateLink({ type: 'recovery', email });
  if (error || !data.properties) {
    if (error?.code === 'user_not_found') return { ok: true };
    console.error('requestResetCode', error);
    return { error: 'save' };
  }
  return sendCode(email, data.properties.email_otp, 'codeMailReset');
}
