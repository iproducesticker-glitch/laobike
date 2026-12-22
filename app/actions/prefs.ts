'use server';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { LANG_COOKIE } from '@/lib/constants';

export async function setLanguage(formData: FormData) {
  const lang = formData.get('lang') === 'en' ? 'en' : 'lo';
  (await cookies()).set('lang', lang, LANG_COOKIE);
  // /en always shows English, so choosing Lao there means going to the Lao home page.
  const from = (await headers()).get('referer') ?? '';
  if (lang === 'lo' && URL.canParse(from) && new URL(from).pathname === '/en') redirect('/');
}
