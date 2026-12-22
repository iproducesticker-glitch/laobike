import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { filtersHref, landingListings } from '@/lib/listings';
import { findLanding, landingHeading, landingHref, landingIntro } from '@/lib/landing';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { ListingCard } from '@/components/ListingCard';
import { BrowseLinks } from '@/components/BrowseLinks';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const landing = findLanding((await params).slug);
  if (!landing) notFound();
  const { lang } = await getPrefs();
  const title = landingHeading(landing, lang);
  const { total } = await landingListings(landing.slug);
  return {
    title,
    ...pageMeta({ title, description: landingIntro(landing, lang), path: landingHref(landing) }),
    // An empty page is no use to a searcher. It opens to Google again when a bike is posted.
    ...(total === 0 && { robots: { index: false, follow: true } }),
  };
}

export default async function LandingPage({ params }: Props) {
  const landing = findLanding((await params).slug);
  if (!landing) notFound();
  const { lang, t } = await getPrefs();
  const { items, total } = await landingListings(landing.slug);
  const heading = landingHeading(landing, lang);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'LaoBike', path: '/' }, { name: heading, path: landingHref(landing) }])} />
      <div className="landing-head">
        <h1>{heading} <small>{total.toLocaleString('en-US')} {t.bikes}</small></h1>
        <p>{landingIntro(landing, lang)}</p>
      </div>
      {items.length === 0 && <div className="empty">{t.landingEmpty}</div>}
      <div className="grid">
        {items.map((l) => <ListingCard key={l.id} l={l} t={t} lang={lang} />)}
      </div>
      <div className="landing-actions">
        <Link href={filtersHref({ [landing.kind]: landing.value })} className="btn btn-primary">{t.landingMore}</Link>
        <Link href="/sell" className="btn btn-accent">{t.postFree}</Link>
      </div>
      <BrowseLinks t={t} lang={lang} current={landing.slug} />
    </>
  );
}
