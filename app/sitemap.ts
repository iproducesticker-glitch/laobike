import type { MetadataRoute } from 'next';
import { landingHref, landingsWithBikes } from '@/lib/landing';
import { listingsForSitemap } from '@/lib/listings';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const languages = { lo: `${SITE_URL}/`, en: `${SITE_URL}/en` };
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, alternates: { languages } },
    { url: `${SITE_URL}/en`, alternates: { languages } },
  ];
  try {
    const bikes = await listingsForSitemap();
    for (const { landing } of landingsWithBikes(bikes)) pages.push({ url: SITE_URL + landingHref(landing) });
    for (const b of bikes) pages.push({ url: `${SITE_URL}/bike/${b.id}`, lastModified: b.created_at, images: b.photos });
  } catch (e) {
    console.error('sitemap', e); // the home pages alone are still a valid sitemap
  }
  return pages;
}
