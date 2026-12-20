'use server';
import { cookies } from 'next/headers';

const YEAR = 60 * 60 * 24 * 365;

export async function setLanguage(formData: FormData) {
  const lang = formData.get('lang') === 'en' ? 'en' : 'lo';
  (await cookies()).set('lang', lang, { path: '/', maxAge: YEAR, sameSite: 'lax' });
}
