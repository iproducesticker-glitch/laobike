import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Inter, Noto_Sans_Lao } from 'next/font/google';
import './globals.css';
import { getPrefs } from '@/lib/prefs';
import { displayName, getUser, isAdmin } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { setLanguage } from './actions/prefs';
import { CurrencySelect } from '@/components/CurrencySelect';
import { LogoMark, PlusIcon } from '@/components/Icons';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const lao = Noto_Sans_Lao({ subsets: ['lao'], variable: '--font-lao', weight: ['400', '500', '600', '700'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://laobike.com'),
  title: { default: 'LaoBike.com – ຊື້-ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ', template: '%s · LaoBike.com' },
  description: 'ຊື້-ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ. ລົງປະກາດຟຣີ, ຕິດຕໍ່ຜູ້ຂາຍໂດຍກົງທາງ WhatsApp. Buy and sell used motorbikes in Laos.',
};

export const viewport: Viewport = { themeColor: '#0F4C5C', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, currency, t } = await getPrefs();
  const user = await getUser();
  const name = user ? displayName(user) : '';
  const avatar = user?.user_metadata?.avatar_url as string | undefined;

  return (
    <html lang={lang} className={`${inter.variable} ${lao.variable}`}>
      <body>
        <div className="page">
          <header className="site-header">
            <div className="wrap">
              <Link href="/" className="logo" aria-label="LaoBike.com">
                <LogoMark />
                <span className="logo-text">LaoBike<span>.com</span></span>
              </Link>
              <div className="spacer" />
              {isAdmin(user) && (
                <Link href="/admin" className="btn btn-ghost" style={{ fontSize: 14 }}>{t.admin}</Link>
              )}
              <form action={setLanguage} className="seg" role="group" aria-label="Language">
                <button type="submit" name="lang" value="lo" aria-pressed={lang === 'lo'}>ລາວ</button>
                <button type="submit" name="lang" value="en" aria-pressed={lang === 'en'}>EN</button>
              </form>
              <CurrencySelect value={currency} label={t.currency} />
              {user ? (
                <span className="user-chip">
                  <span className="avatar">
                    {avatar ? <img src={avatar} alt="" width={32} height={32} referrerPolicy="no-referrer" /> : name.slice(0, 1).toUpperCase()}
                  </span>
                  <span>{name}</span>
                  <form action="/auth/signout" method="post">
                    <button type="submit" className="btn btn-ghost" style={{ fontSize: 13, minHeight: 36, padding: '0 10px' }}>{t.signout}</button>
                  </form>
                </span>
              ) : (
                <Link href="/signin" className="btn btn-ghost">{t.signin}</Link>
              )}
              <Link href="/sell" className="btn btn-accent"><PlusIcon />{t.postFree}</Link>
            </div>
          </header>
          {!isSupabaseConfigured() && (
            <div className="banner banner-warn" role="status"><div className="wrap">{t.notConfigured}</div></div>
          )}
          <main className="wrap">{children}</main>
          <footer className="site-footer">
            <div className="wrap">
              <span>laobike.com · {t.footer}</span>
              <span>{t.rateNote}</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
