import { getPrefs } from '@/lib/prefs';
import { SavedList } from '@/components/SavedList';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Saved', robots: { index: false } };

export default async function Saved() {
  const { lang, t } = await getPrefs();
  return (
    <>
      <div className="sec-head" style={{ marginTop: 8 }}>
        <h2 style={{ fontSize: 22 }}>{t.savedTitle}</h2>
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t.savedNote}</span>
      </div>
      <SavedList t={t} lang={lang} />
    </>
  );
}
