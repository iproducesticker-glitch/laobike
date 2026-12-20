import { adminEmails } from './auth.ts';

export type EmailStatus = 'sent' | 'failed' | 'skipped';

/** Sends a plain email through Resend (https://resend.com). Never throws. */
export async function sendAdminEmail(subject: string, html: string): Promise<{ status: EmailStatus; detail?: string }> {
  const key = process.env.RESEND_API_KEY;
  const to = adminEmails();
  if (!key || key.startsWith('re_XXXX') || to.length === 0) return { status: 'skipped', detail: 'RESEND_API_KEY or ADMIN_EMAILS not set' };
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
