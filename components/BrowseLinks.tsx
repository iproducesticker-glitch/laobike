import Link from 'next/link';
import { getLandings } from '@/lib/listings';
import { landingHref, type LandingKind } from '@/lib/landing';
import type { Lang, T } from '@/lib/i18n';

/** Links to the brand, province and type pages that have bikes right now. */
export async function BrowseLinks({ t, lang, current }: { t: T; lang: Lang; current?: string }) {
  const all = (await getLandings()).filter((x) => x.landing.slug !== current);
  const groups: [LandingKind, string][] = [['brand', t.brand], ['province', t.province], ['type', t.typeK]];
  return (
    <>
      {groups.map(([kind, label]) => {
        const list = all.filter((x) => x.landing.kind === kind);
        return list.length > 0 && (
          <nav key={kind} className="browse" aria-label={label}>
            <strong>{label}</strong>
            {list.map(({ landing, count }) => (
              <Link key={landing.slug} className="pill" href={landingHref(landing)}>{landing.name[lang]} ({count})</Link>
            ))}
          </nav>
        );
      })}
    </>
  );
}
