import type { Metadata } from 'next';
import Link from 'next/link';
import { getPrefs } from '@/lib/prefs';
import { PRIVACY } from '@/lib/privacy';

export const metadata: Metadata = {
  title: 'ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ (Privacy Policy)',
  description: 'LaoBike ເກັບຂໍ້ມູນຫຍັງ, ໃຊ້ເຮັດຫຍັງ ແລະ ວິທີລຶບບັນຊີ. What LaoBike collects, why, and how to delete your account.',
  alternates: { canonical: '/privacy' },
};

/** Public privacy policy. Facebook's app settings link here and to #delete, so keep both addresses working. */
export default async function Privacy() {
  const { lang, t } = await getPrefs();
  const p = PRIVACY[lang];
  return (
    <article className="panel legal">
      <h1>{p.title}</h1>
      <p className="legal-date">{p.updated}</p>
      <p>{p.intro}</p>
      {p.sections.map((s) => (
        <section key={s.title} id={s.id}>
          <h2>{s.title}</h2>
          {s.text && <p>{s.text}</p>}
          {s.steps && <ol>{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>}
          {s.items && <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>}
          {s.after && <p>{s.after}</p>}
          {s.id === 'delete' && <Link href="/me" className="btn btn-primary">{t.accountTitle}</Link>}
        </section>
      ))}
    </article>
  );
}
