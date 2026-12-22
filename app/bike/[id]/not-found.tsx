import Link from 'next/link';
import { getPrefs } from '@/lib/prefs';

/** A sold, hidden or mistyped listing. Next.js also tells Google not to list this address. */
export default async function BikeNotFound() {
  const { t } = await getPrefs();
  return (
    <div className="empty" style={{ maxWidth: 560, margin: '40px auto' }}>
      <p>{t.notFound}</p>
      <Link href="/" className="back-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>{t.back}</Link>
    </div>
  );
}
