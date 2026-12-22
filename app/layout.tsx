import { TapFeedback } from '@/components/TapFeedback';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Inter, Noto_Sans_Lao } from 'next/font/google';
import './globals.css';
import { getPrefs } from '@/lib/prefs';
import { displayName, getUser, isAdmin } from '@/lib/auth';
import { isSupabaseConfigured, configProblem } from '@/lib/supabase/config';
import { setLanguage } from './actions/prefs';
import { LogoMark, PlusIcon } from '@/components/Icons';
import { BottomNav } from '@/components/BottomNav';
import { FeedbackButton } from '@/components/FeedbackButton';
import { SITE_URL } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const lao = Noto_Sans_Lao({ subsets: ['lao'], variable: '--font-lao', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'ຊື້ ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ – LaoBike', template: '%s · LaoBike' },
  description: 'ຊື້-ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ. ລົງປະກາດຟຣີ, ຕິດຕໍ່ຜູ້ຂາຍໂດຍກົງທາງ WhatsApp. Buy and sell used motorbikes in Laos.',
};

export const viewport: Viewport = { themeColor: '#F3F6FC', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getPrefs();
  const user = await getUser();
  const name = user ? displayName(user) : '';
  const avatar = user?.user_metadata?.avatar_url as string | undefined;

  return (
    <html lang={lang} className={`${inter.variable} ${lao.variable}`}>
      <body>
        <TapFeedback />
        <div className="page">
          <header className="site-header">
            <div className="wrap">
              <Link href="/" className="logo" aria-label="LaoBike.LA">
                <LogoMark />
                <span className="logo-col">
                  <span className="logo-text">LaoBike<span>.LA</span></span>
                  {user && <small className="greet">{t.hello} {name.split(" ")[0]}</small>}
                </span>
              </Link>
              <nav className="top-links" aria-label="Main">
                <Link href="/">{t.navHome}</Link>
                <Link href="/saved">{t.navSaved}</Link>
                {isAdmin(user) && <Link href="/admin">{t.admin}</Link>}
              </nav>
              <div className="spacer" />
              <form action={setLanguage} className="seg" role="group" aria-label="Language">
                <button type="submit" name="lang" value="lo" aria-pressed={lang === 'lo'}>ລາວ</button>
                <button type="submit" name="lang" value="en" aria-pressed={lang === 'en'}>EN</button>
              </form>
              <Link href="/sell" className="btn btn-accent hide-sm" style={{ borderRadius: 999 }}><PlusIcon />{t.postFree}</Link>
              {user ? (
                <Link href="/me" className="avatar" aria-label={t.navAccount}>
                  {avatar ? <img src={avatar} alt="" width={40} height={40} referrerPolicy="no-referrer" /> : name.slice(0, 1).toUpperCase()}
                </Link>
              ) : (
                <Link href="/signin" className="btn btn-ghost" style={{ borderRadius: 999 }}>{t.signin}</Link>
              )}
            </div>
          </header>
          {!isSupabaseConfigured() && (
            <div className="banner banner-warn" role="status"><div className="wrap">{t.notConfigured} <small style={{ opacity: 0.7 }}>({configProblem()})</small></div></div>
          )}
          <main className="wrap">{children}</main>
          <FeedbackButton labels={{ open: t.fbOpen, title: t.fbTitle, sub: t.fbSub, placeholder: t.fbPh, contact: t.fbContact, send: t.fbSend, sending: t.fbSending, thanks: t.fbThanks, error: t.saveError, tooMany: t.fbTooMany, close: t.close }} />
          <BottomNav labels={{ home: t.navHome, sell: t.navSell, saved: t.navSaved, account: t.navAccount }} />
          <footer className="site-footer">
            <div className="wrap">
              <span>laobike.la · {t.footer}</span>
              <span>{t.priceNote}</span>
            </div>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
