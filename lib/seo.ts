import type { Metadata } from 'next';
import type { Listing } from './listings.ts';
import { bikeTitle, ccText, joinKnown, kmText, modelText, priceText, yearText, NO_PRICE } from './bike.ts';
import { provinceName, typeName } from './constants.ts';
import { SITE_URL } from './site.ts';

export const SITE_NAME = 'LaoBike';
const SHARE_IMAGE = '/share.png';

/** Address, sharing card and description for one page. `path` is the page's one official address. */
export function pageMeta(p: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { type: 'website', siteName: SITE_NAME, title: p.title, description: p.description, url: p.path, images: [p.image ?? SHARE_IMAGE] },
    twitter: { card: 'summary_large_image' },
  };
}

type Bike = Pick<Listing, 'id' | 'brand' | 'model' | 'year' | 'type' | 'cc' | 'km' | 'color' | 'description' | 'price' | 'currency' | 'province' | 'photos'>;

/** "Honda PCX 160 2023 ມືສອງ ນະຄອນຫຼວງວຽງຈັນ", leaving out whatever the seller did not give. */
export function bikePageTitle(l: Bike): string {
  return [bikeTitle(l, 'lo'), 'ມືສອງ', provinceName(l.province, 'lo')].filter(Boolean).join(' ');
}

export function bikePageDescription(l: Bike): string {
  const facts = joinKnown([
    `ຂາຍ ${bikePageTitle(l)}`, priceText(l), typeName(l.type, 'lo'), ccText(l.cc), kmText(l.km, 'ກມ'), l.color ?? '',
  ]);
  const own = (l.description ?? '').replace(/\s+/g, ' ').trim();
  const text = own ? `${facts}. ${own}` : `${facts}. ເບິ່ງຮູບ ແລະ ຕິດຕໍ່ຜູ້ຂາຍທາງ WhatsApp.`;
  return text.length > 200 ? text.slice(0, 199).trimEnd() + '…' : text;
}

/** schema.org data for one bike. Google needs a price to accept a Product, so a bike without one is only a Motorcycle. */
export function bikeJsonLd(l: Bike): Record<string, unknown> {
  const url = `${SITE_URL}/bike/${l.id}`;
  const priced = l.price > NO_PRICE;
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': priced ? ['Product', 'Motorcycle'] : 'Motorcycle',
    name: bikeTitle(l, 'lo'),
    description: bikePageDescription(l),
    url,
    itemCondition: 'https://schema.org/UsedCondition',
  };
  if (l.photos.length) data.image = l.photos;
  if (l.brand && l.brand !== 'Other') data.brand = { '@type': 'Brand', name: l.brand };
  if (modelText(l.model)) data.model = modelText(l.model);
  if (yearText(l.year)) data.vehicleModelDate = yearText(l.year);
  if (l.color) data.color = l.color;
  if (l.km > 0) data.mileageFromOdometer = { '@type': 'QuantitativeValue', value: l.km, unitCode: 'KMT' };
  if (l.cc > 0) data.vehicleEngine = { '@type': 'EngineSpecification', engineDisplacement: { '@type': 'QuantitativeValue', value: l.cc, unitCode: 'CMQ' } };
  if (priced) {
    data.offers = {
      '@type': 'Offer', url, price: l.price, priceCurrency: l.currency,
      availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/UsedCondition',
    };
  }
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: SITE_URL + x.path })),
  };
}

export function siteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: ['LaoBike.LA', 'laobike.la'],
    url: `${SITE_URL}/`,
  };
}

/** JSON that is safe inside a <script> tag, whatever a seller typed. */
export function safeJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
