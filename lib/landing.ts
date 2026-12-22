import { BIKE_TYPES, BRANDS, PROVINCES } from './constants.ts';
import type { Lang } from './i18n.ts';

/**
 * Pages that search engines can list for "Honda", "Vientiane", "scooter" and so on:
 * /motorbikes/honda, /motorbikes/vientiane-capital, /motorbikes/scooter.
 * A page is linked, listed in the sitemap and open to Google only while it has bikes for sale.
 */
export type LandingKind = 'brand' | 'province' | 'type';
export interface Landing {
  slug: string;
  kind: LandingKind;
  /** The value stored on the listing. */
  value: string;
  name: Record<Lang, string>;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const TYPE_SLUGS: Record<string, string> = { scooter: 'scooter', manual: 'manual', sport: 'sport', big: 'big-bike' };

export const LANDINGS: Landing[] = [
  ...BRANDS.filter((b) => b !== 'Other').map((b): Landing => ({ slug: slugify(b), kind: 'brand', value: b, name: { lo: b, en: b } })),
  ...PROVINCES.map(([code, lo, en]): Landing => ({ slug: slugify(en), kind: 'province', value: code, name: { lo, en } })),
  ...BIKE_TYPES.map(([code, lo, en]): Landing => ({ slug: TYPE_SLUGS[code] ?? slugify(code), kind: 'type', value: code, name: { lo, en } })),
];

export function findLanding(slug: string): Landing | undefined {
  return LANDINGS.find((l) => l.slug === slug);
}

export function landingHref(l: Landing): string {
  return `/motorbikes/${l.slug}`;
}

export function landingHeading(l: Landing, lang: Lang): string {
  const n = l.name[lang];
  if (lang === 'lo') return l.kind === 'brand' ? `ລົດຈັກ ${n} ມືສອງ` : l.kind === 'province' ? `ລົດຈັກມືສອງ ${n}` : `${n} ມືສອງ`;
  return l.kind === 'brand' ? `Used ${n} motorbikes in Laos` : l.kind === 'province' ? `Used motorbikes in ${n}` : `Used motorbikes in Laos: ${n}`;
}

export function landingIntro(l: Landing, lang: Lang): string {
  const n = l.name[lang];
  if (lang === 'lo') {
    const what = l.kind === 'brand' ? `ລົດຈັກ ${n} ມືສອງ ທົ່ວລາວ` : l.kind === 'province' ? `ລົດຈັກມືສອງ ທີ່ປະກາດຂາຍຢູ່ ${n}` : `ລົດຈັກມືສອງ ປະເພດ ${n} ທົ່ວລາວ`;
    return `${what}. ເບິ່ງຮູບ, ລາຄາ, ປີຜະລິດ ແລະ ຕິດຕໍ່ຜູ້ຂາຍໂດຍກົງທາງ WhatsApp.`;
  }
  const what = l.kind === 'brand' ? `Used ${n} motorbikes for sale across Laos` : l.kind === 'province' ? `Used motorbikes for sale in ${n}, Laos` : `Used motorbikes for sale across Laos: ${n}`;
  return `${what}. See photos, prices and year, and contact the seller directly on WhatsApp.`;
}

export interface FacetRow { brand: string; province: string; type: string }

/** The landing pages that have at least one bike, with how many. */
export function landingsWithBikes(rows: FacetRow[]): { landing: Landing; count: number }[] {
  return LANDINGS
    .map((landing) => ({ landing, count: rows.filter((r) => r[landing.kind] === landing.value).length }))
    .filter((x) => x.count > 0);
}
