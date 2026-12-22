import { normalizeLaoPhone } from './phone.ts';

export const MIN_PASSWORD = 8;
/** Supabase (bcrypt) refuses passwords longer than 72 bytes. */
const MAX_PASSWORD_BYTES = 72;

export function cleanEmail(v: unknown): string | null {
  const e = String(v ?? '').trim().toLowerCase();
  return e.length <= 254 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>".]{2,}$/.test(e) ? e : null;
}

export type PasswordProblem = 'short' | 'long' | 'mismatch';

export function passwordProblem(password: string, again: string): PasswordProblem | null {
  if (password.length < MIN_PASSWORD) return 'short';
  if (new TextEncoder().encode(password).length > MAX_PASSWORD_BYTES) return 'long';
  return password === again ? null : 'mismatch';
}

export type SignupField = 'name' | 'email' | 'phone';

/** Tidies the profile part of the sign-up form, or names the first field that is wrong. */
export function cleanProfile(input: { name: string; email: string; phone: string }):
  { name: string; email: string; phone: string } | { bad: SignupField } {
  const name = String(input.name ?? '').trim().replace(/\s+/g, ' ').slice(0, 60);
  if (!name) return { bad: 'name' };
  const email = cleanEmail(input.email);
  if (!email) return { bad: 'email' };
  const phone = normalizeLaoPhone(input.phone);
  if (!phone) return { bad: 'phone' };
  return { name, email, phone };
}
