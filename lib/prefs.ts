import { cookies } from 'next/headers';
import { DICT, type Lang } from './i18n.ts';

export async function getPrefs() {
  const c = await cookies();
  const lang: Lang = c.get('lang')?.value === 'en' ? 'en' : 'lo';
  return { lang, t: DICT[lang] };
}
