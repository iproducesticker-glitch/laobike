/**
 * The public address of the site. NEXT_PUBLIC_SITE_URL can override it, but an old
 * *.vercel.app value is ignored so a forgotten setting can't send links to the old address.
 */
const DEFAULT_SITE = 'https://www.laobike.la';
const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '');
export const SITE_URL = /^https?:\/\//.test(fromEnv) && !fromEnv.includes('vercel.app') ? fromEnv : DEFAULT_SITE;
