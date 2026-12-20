'use server';
import { cookies } from 'next/headers';
import { CURRENCIES, type Currency } from '@/lib/constants';

const YEAR = 60 * 60 * 24 * 365;

export async function setLanguage(formData: FormData) {
  const lang = formData.get('lang') === 'en' ? 'en' : 'lo';
  (await cookies()).set('lang', lang, { path: '/', maxAge: YEAR, sameSite: 'lax' });
}

export async function setCurrency(formData: FormData) {
  const cur = String(formData.get('cur')) as Currency;
  if (!CURRENCIES.includes(cur)) return;
  (await cookies()).set('cur', cur, { path: '/', maxAge: YEAR, sameSite: 'lax' });
}
