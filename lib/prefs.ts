import { cookies } from 'next/headers';
import { CURRENCIES, type Currency } from './constants.ts';
import { DICT, type Lang } from './i18n.ts';

export async function getPrefs() {
  const c = await cookies();
  const lang: Lang = c.get('lang')?.value === 'en' ? 'en' : 'lo';
  const raw = c.get('cur')?.value as Currency | undefined;
  const currency: Currency = raw && CURRENCIES.includes(raw) ? raw : 'LAK';
  return { lang, currency, t: DICT[lang] };
}
