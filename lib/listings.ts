import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { CC_BANDS, CURRENCIES, PAPERS, type Currency, type Papers } from './constants.ts';
import { NO_PRICE } from './bike.ts';
import { buildSearchText, matchesTokens, searchTokens } from './search.ts';
import { isSupabaseConfigured } from './supabase/config.ts';
import { supabasePublic, supabaseServer } from './supabase/server.ts';
import { findLanding, landingsWithBikes } from './landing.ts';
import { DEMO_LISTINGS } from './demo.ts';

export interface Listing {
  id: string;
  seller_name: string;
  seller_provider: string;
  brand: string;
  model: string;
  type: string;
  year: number;
  cc: number;
  km: number;
  color: string | null;
  papers: Papers;
  description: string | null;
  price: number;
  currency: Currency;
  province: string;
  district: string | null;
  photos: string[];
  phone_last2: string;
  reveals: number;
  is_live: boolean;
  created_at: string;
}

export const PUBLIC_COLUMNS =
  'id,seller_name,seller_provider,brand,model,type,year,cc,km,color,papers,description,price,currency,province,district,photos,phone_last2,reveals,is_live,created_at';

export const PAGE_SIZE = 24;

export interface Filters {
  q: string;
  province: string;
  type: string;
  brand: string;
  cur: string;
  maxPrice: string;
  minYear: string;
  cc: string;
  maxKm: string;
  papers: string;
  sort: 'new' | 'low' | 'high' | 'km';
  page: number;
}

type Params = Record<string, string | string[] | undefined>;

export function parseFilters(sp: Params): Filters {
  const one = (k: string) => {
    const v = sp[k];
    return (Array.isArray(v) ? v[0] : v ?? '').slice(0, 100);
  };
  const sort = one('sort');
  return {
    q: one('q'),
    province: one('province'),
    type: one('type'),
    brand: one('brand'),
    cur: (CURRENCIES as string[]).includes(one('cur')) ? one('cur') : '',
    maxPrice: /^\d+$/.test(one('maxPrice')) ? one('maxPrice') : '',
    minYear: /^\d{4}$/.test(one('minYear')) ? one('minYear') : '',
    cc: one('cc') in CC_BANDS ? one('cc') : '',
    maxKm: /^\d+$/.test(one('maxKm')) ? one('maxKm') : '',
    papers: (PAPERS as string[]).includes(one('papers')) ? one('papers') : '',
    sort: (['new', 'low', 'high', 'km'] as const).find((s) => s === sort) ?? 'new',
    page: Math.max(1, Math.min(500, parseInt(one('page') || '1', 10) || 1)),
  };
}

/** Builds a URL for the home page with the given filters, dropping empty ones. */
export function filtersHref(f: Partial<Filters>): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) {
    if (v === '' || v === undefined || (k === 'sort' && v === 'new') || (k === 'page' && v === 1)) continue;
    p.set(k, String(v));
  }
  const s = p.toString();
  return s ? `/?${s}` : '/';
}

export interface SearchResult {
  items: Listing[];
  total: number;
  demo: boolean;
}

export async function searchListings(f: Filters): Promise<SearchResult> {
  const tokens = searchTokens(f.q);
  const from = (f.page - 1) * PAGE_SIZE;

  if (!isSupabaseConfigured()) {
    let list = DEMO_LISTINGS.filter((l) => l.is_live && matchesTokens(buildSearchText(l), tokens));
    list = list.filter(
      (l) =>
        (!f.province || l.province === f.province) &&
        (!f.type || l.type === f.type) &&
        (!f.brand || l.brand === f.brand) &&
        (!f.cur || l.currency === f.cur) &&
        (!f.maxPrice || (l.currency === (f.cur || 'LAK') && l.price > NO_PRICE && l.price <= Number(f.maxPrice))) &&
        (!f.minYear || l.year >= Number(f.minYear)) &&
        (!f.cc || (l.cc > 0 && l.cc >= CC_BANDS[f.cc][0] && l.cc <= CC_BANDS[f.cc][1])) &&
        (!f.maxKm || (l.km > 0 && l.km <= Number(f.maxKm))) &&
        (!f.papers || l.papers === f.papers) &&
        ((f.sort !== 'low' && f.sort !== 'high') || l.price > NO_PRICE) &&
        (f.sort !== 'km' || l.km > 0),
    );
    const sorters = {
      new: (a: Listing, b: Listing) => b.created_at.localeCompare(a.created_at),
      low: (a: Listing, b: Listing) => a.currency.localeCompare(b.currency) || a.price - b.price,
      high: (a: Listing, b: Listing) => a.currency.localeCompare(b.currency) || b.price - a.price,
      km: (a: Listing, b: Listing) => a.km - b.km,
    };
    list = list.slice().sort(sorters[f.sort]);
    return { items: list.slice(from, from + PAGE_SIZE), total: list.length, demo: true };
  }

  const supabase = await supabaseServer();
  let q = supabase.from('listings').select(PUBLIC_COLUMNS, { count: 'exact' }).eq('is_live', true);
  // Every word must appear in the listing's search text: "honda pcx 160" narrows, "pcx" alone widens.
  for (const tok of tokens) q = q.like('search_text', `%${tok}%`);
  if (f.province) q = q.eq('province', f.province);
  if (f.type) q = q.eq('type', f.type);
  if (f.brand) q = q.eq('brand', f.brand);
  if (f.cur) q = q.eq('currency', f.cur);
  // A max price only means something in one currency: without a chosen currency it applies to kip.
  if (f.maxPrice) q = q.eq('currency', f.cur || 'LAK').gt('price', NO_PRICE).lte('price', Number(f.maxPrice));
  if (f.minYear) q = q.gte('year', Number(f.minYear));
  if (f.cc) q = q.gt('cc', 0).gte('cc', CC_BANDS[f.cc][0]).lte('cc', CC_BANDS[f.cc][1]);
  if (f.maxKm) q = q.gt('km', 0).lte('km', Number(f.maxKm));
  if (f.papers) q = q.eq('papers', f.papers);
  // Bikes without a price or mileage can't be placed in that order, so those sorts leave them out.
  if (f.sort === 'low' || f.sort === 'high') q = q.gt('price', NO_PRICE);
  if (f.sort === 'km') q = q.gt('km', 0);
  // Prices in different currencies are never converted, so price order groups by currency first.
  if (f.sort === 'low') q = q.order('currency').order('price', { ascending: true });
  else if (f.sort === 'high') q = q.order('currency').order('price', { ascending: false });
  else if (f.sort === 'km') q = q.order('km', { ascending: true });
  q = q.order('created_at', { ascending: false }).range(from, from + PAGE_SIZE - 1);

  const { data, count, error } = await q;
  if (error) {
    console.error('searchListings', error);
    return { items: [], total: 0, demo: false };
  }
  return { items: (data ?? []) as unknown as Listing[], total: count ?? 0, demo: false };
}

/** One listing. Cached per request, so the page title and the page body share one query. */
export const getListing = cache(async (id: string): Promise<Listing | null> => {
  if (!isSupabaseConfigured()) return DEMO_LISTINGS.find((l) => l.id === id) ?? null;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await supabaseServer();
  const { data } = await supabase.from('listings').select(PUBLIC_COLUMNS).eq('id', id).eq('is_live', true).maybeSingle();
  return (data as unknown as Listing) ?? null;
});

/** The newest bikes of one brand, province or type page. Cached per request: the title and the body share one query. */
export const landingListings = cache(async (slug: string): Promise<SearchResult> => {
  const l = findLanding(slug);
  if (!l) return { items: [], total: 0, demo: false };
  return searchListings(parseFilters({ [l.kind]: l.value }));
});

type SitemapRow = Pick<Listing, 'id' | 'brand' | 'province' | 'type' | 'photos' | 'created_at'>;

/** Every live listing, newest first. The database returns at most 1,000 rows at a time, so this reads page by page. */
export async function listingsForSitemap(): Promise<SitemapRow[]> {
  if (!isSupabaseConfigured()) return DEMO_LISTINGS;
  const db = supabasePublic();
  const rows: SitemapRow[] = [];
  const size = 1000;
  while (rows.length < 40000) {
    const { data, error } = await db.from('listings').select('id,brand,province,type,photos,created_at').eq('is_live', true)
      .order('created_at', { ascending: false }).order('id').range(rows.length, rows.length + size - 1);
    if (error) throw error;
    rows.push(...((data ?? []) as SitemapRow[]));
    if ((data ?? []).length < size) break;
  }
  return rows;
}

const cachedLandings = unstable_cache(async () => {
  const found = landingsWithBikes(await listingsForSitemap());
  return found.map(({ landing, count }) => ({ slug: landing.slug, count }));
}, ['landings'], { revalidate: 600 });

/** The brand, province and type pages that have bikes. Counts can be up to 10 minutes old. */
export async function getLandings() {
  try {
    return (await cachedLandings()).flatMap(({ slug, count }) => {
      const landing = findLanding(slug);
      return landing ? [{ landing, count }] : [];
    });
  } catch (e) {
    console.error('getLandings', e); // the links are extra: the page still works without them
    return [];
  }
}

/** Number of live listings, used for the "free until 1,000 bikes" counter. */
export async function countLiveListings(): Promise<number> {
  if (!isSupabaseConfigured()) return DEMO_LISTINGS.length;
  const supabase = await supabaseServer();
  const { count } = await supabase.from('listings').select('id', { count: 'exact', head: true }).eq('is_live', true);
  return count ?? 0;
}
