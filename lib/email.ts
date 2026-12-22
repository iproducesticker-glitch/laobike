import { adminEmails } from './auth.ts';

export type EmailStatus = 'sent' | 'failed' | 'skipped';

function resendKey(): string {
  const key = (process.env.RESEND_API_KEY ?? '').trim();
  return key.startsWith('re_XXXX') ? '' : key;
}

/**
 * Whether email can reach anyone, not only the admin. Resend's test address (resend.dev) delivers only to the
 * owner of the Resend account, so EMAIL_FROM must use a verified domain. Email sign-up stays hidden until then.
 */
export function canEmailUsers(): boolean {
  const from = (process.env.EMAIL_FROM ?? '').toLowerCase();
  return !!resendKey() && from.includes('@') && !from.includes('resend.dev');
}

/** Tells the admin something. Never throws. */
export async function sendAdminEmail(subject: string, html: string): Promise<{ status: EmailStatus; detail?: string }> {
  const to = adminEmails();
  if (!resendKey() || to.length === 0) return { status: 'skipped', detail: 'RESEND_API_KEY or ADMIN_EMAILS not set' };
  return sendEmail(to, subject, html);
}

/** Sends an email through Resend (https://resend.com). Never throws. */
export async function sendEmail(to: string[], subject: string, html: string): Promise<{ status: EmailStatus; detail?: string }> {
  const key = resendKey();
  if (!key) return { status: 'skipped', detail: 'RESEND_API_KEY not set' };
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.EMAIL_FROM || 'LaoBike <onboarding@resend.dev>', to, subject, html }),
    });
    if (!r.ok) return { status: 'failed', detail: `${r.status} ${(await r.text()).slice(0, 300)}` };
    return { status: 'sent' };
  } catch (e) {
    return { status: 'failed', detail: String(e).slice(0, 300) };
  }
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
