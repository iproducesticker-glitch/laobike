import type { Metadata } from 'next';
import Link from 'next/link';
import { getPrefs } from '@/lib/prefs';
import { countLiveListings, filtersHref, parseFilters, searchListings, PAGE_SIZE } from '@/lib/listings';
import { BIKE_TYPES, BRANDS, FREE_LISTING_LIMIT, KM_STEPS, PRICE_STEPS, PROVINCES, yearOptions, type Currency } from '@/lib/constants';
import { formatMoney } from '@/lib/money';
import { ListingCard } from '@/components/ListingCard';
import { AutoSubmitSelect } from '@/components/AutoSubmitSelect';
import { BrowseLinks } from '@/components/BrowseLinks';
import { JsonLd } from '@/components/JsonLd';
import { homeMetadata } from '@/lib/home-meta';
import { siteJsonLd } from '@/lib/seo';
import { CategoryIcon, FilterIcon, SearchIcon } from '@/components/Icons';

export const dynamic = 'force-dynamic';

function PromoArt() {
  return (
    <svg className="promo-art" viewBox="0 0 320 200" aria-hidden="true">
      <ellipse cx="170" cy="182" rx="140" ry="12" fill="#1D5BFF" opacity=".15" />
      <rect x="200" y="40" width="70" height="140" rx="10" fill="#fff" opacity=".45" />
      <rect x="230" y="70" width="70" height="110" rx="10" fill="#fff" opacity=".3" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="80" cy="140" r="36" stroke="#0E1A3A" strokeWidth="12" />
        <circle cx="80" cy="140" r="16" stroke="#fff" strokeWidth="6" />
        <circle cx="240" cy="140" r="36" stroke="#0E1A3A" strokeWidth="12" />
        <circle cx="240" cy="140" r="16" stroke="#fff" strokeWidth="6" />
        <path d="M80 140l46-58h70l44 58" stroke="#1D5BFF" strokeWidth="12" />
        <path d="M126 82l-14-26h-26M196 82l14-30h26" stroke="#0E1A3A" strokeWidth="9" />
        <path d="M120 98h70l-10 34h-46z" fill="#1D5BFF" stroke="#1D5BFF" strokeWidth="6" />
        <path d="M150 74h52" stroke="#0E1A3A" strokeWidth="12" />
      </g>
    </svg>
  );
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const meta = homeMetadata('lo');
  const f = parseFilters(await searchParams);
  const href = filtersHref(f);
  if (href === '/') return meta;
  // Later pages lead Google to older bikes. Search and filter results are endless variations of the same bikes, so they stay out.
  if (href === `/?page=${f.page}`) return { ...meta, alternates: { canonical: href } };
  return { ...meta, alternates: undefined, robots: { index: false, follow: true } };
}

export default async function Home({ searchParams }: Props) {
  const { lang, t } = await getPrefs();
  const f = parseFilters(await searchParams);
  const [{ items, total, demo }, liveCount] = await Promise.all([searchListings(f), countLiveListings()]);
  const L = lang === 'lo' ? 1 : 2;
  const left = Math.max(0, FREE_LISTING_LIMIT - liveCount);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pc = (f.cur || 'LAK') as Currency;
  const filtering = !!(f.province || f.brand || f.cur || f.maxPrice || f.minYear || f.cc || f.maxKm || f.papers);

  return (
    <>
      <form id="f" role="search" action="/" method="get">
        <input type="checkbox" id="ft" className="sr-only" defaultChecked={filtering} aria-label={t.openFilters} />
        <div className="searchbar">
          <label className="search-pill">
            <SearchIcon />
            <span className="sr-only">{t.searchPh}</span>
            <input type="search" name="q" defaultValue={f.q} placeholder={t.searchPh} enterKeyHint="search" />
            <button type="submit" className="search-go">{t.searchBtn}</button>
          </label>
          <label htmlFor="ft" className="filter-btn" title={t.openFilters}><FilterIcon /><span className="sr-only">{t.openFilters}</span></label>
        </div>
        <div className="panel filters">
          <label className="lb">{t.province}
            <AutoSubmitSelect className="f" name="province" defaultValue={f.province}>
              <option value="">{t.allProvinces}</option>
              {PROVINCES.map((p) => <option key={p[0]} value={p[0]}>{p[L]}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.brand}
            <AutoSubmitSelect className="f" name="brand" defaultValue={f.brand}>
              <option value="">{t.all}</option>
              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.priceCur}
            <AutoSubmitSelect className="f" name="cur" defaultValue={f.cur}>
              <option value="">{t.all}</option>
              <option value="LAK">₭ LAK</option>
              <option value="USD">$ USD</option>
              <option value="THB">฿ THB</option>
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.maxPrice}
            <AutoSubmitSelect key={f.cur} className="f" name="maxPrice" defaultValue={f.maxPrice}>
              <option value="">{t.any}</option>
              {PRICE_STEPS[pc].map((v) => <option key={v} value={String(v)}>{formatMoney(v, pc)}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.yearFrom}
            <AutoSubmitSelect className="f" name="minYear" defaultValue={f.minYear}>
              <option value="">{t.any}</option>
              {yearOptions().map((y) => <option key={y} value={y}>{y}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.engine}
            <AutoSubmitSelect className="f" name="cc" defaultValue={f.cc}>
              <option value="">{t.any}</option>
              <option value="s">≤ 115cc</option>
              <option value="m">116 – 160cc</option>
              <option value="l">&gt; 160cc</option>
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.maxKm}
            <AutoSubmitSelect className="f" name="maxKm" defaultValue={f.maxKm}>
              <option value="">{t.any}</option>
              {KM_STEPS.map((v) => <option key={v} value={String(v)}>{v.toLocaleString('en-US')} {t.km}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.papers}
            <AutoSubmitSelect className="f" name="papers" defaultValue={f.papers}>
              <option value="">{t.any}</option>
              <option value="full">{t.papersFull}</option>
              <option value="use">{t.papersUse}</option>
              <option value="raw">{t.papersRaw}</option>
            </AutoSubmitSelect>
          </label>
          <div className="filters-actions">
            <Link href="/" className="btn btn-ghost" style={{ borderRadius: 999 }}>{t.reset}</Link>
            <button type="submit" className="btn btn-primary" style={{ borderRadius: 999 }}>{t.apply}</button>
          </div>
        </div>
        {f.type && <input type="hidden" name="type" value={f.type} />}
      </form>

      {!f.q && !filtering && f.page === 1 && (
        <section className="promo">
          <div className="promo-text">
            <small>{t.promoKicker}</small>
            <h1>{t.promoTitle}</h1>
            <span className="free-line">{t.freeLeft} {left.toLocaleString('en-US')} {t.freeUntil}</span>
            <div className="bar"><div style={{ width: Math.max(2, Math.min(100, (liveCount / FREE_LISTING_LIMIT) * 100)) + '%' }} /></div>
            <Link href="/sell" className="btn btn-primary">{t.promoCta} →</Link>
          </div>
          <PromoArt />
        </section>
      )}

      <nav className="cats" aria-label={t.categories}>
        {[['', t.allTypes] as const, ...BIKE_TYPES.map((x) => [x[0], x[L]] as const)].map(([code, label]) => (
          <Link key={code} className="cat" aria-current={f.type === code} href={filtersHref({ ...f, type: code, page: 1 })}>
            <CategoryIcon code={code} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className="sec-head">
        <h2>
          {f.q || filtering ? t.results : t.latest}
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginLeft: 8 }}>{total.toLocaleString('en-US')} {t.bikes}</span>
          {demo && <span className="pill" style={{ fontSize: 11, marginLeft: 8 }}>{t.sample}</span>}
        </h2>
        <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--muted)' }}>{t.sort}
          <AutoSubmitSelect form="f" className="sort-sel" name="sort" defaultValue={f.sort}>
            <option value="new">{t.sortNew}</option>
            <option value="low">{t.sortLow}</option>
            <option value="high">{t.sortHigh}</option>
            <option value="km">{t.sortKm}</option>
          </AutoSubmitSelect>
        </label>
      </div>
      {f.q && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--ink-2)', marginBottom: 12 }}>
          {t.resultsFor} <strong style={{ color: 'var(--ink)' }}>“{f.q}”</strong>
          <Link className="pill" href={filtersHref({ ...f, q: '', page: 1 })}>× {t.clearSearch}</Link>
        </div>
      )}
      {items.length === 0 && <div className="empty">{t.noResults}</div>}
      <div className="grid">
        {items.map((l) => <ListingCard key={l.id} l={l} t={t} lang={lang} />)}
      </div>
      {pages > 1 && (
        <nav className="pager" aria-label="Pages">
          {f.page > 1 && <Link className="btn btn-ghost" style={{ borderRadius: 999 }} href={filtersHref({ ...f, page: f.page - 1 })}>{t.prev}</Link>}
          <span>{f.page} / {pages}</span>
          {f.page < pages && <Link className="btn btn-ghost" style={{ borderRadius: 999 }} href={filtersHref({ ...f, page: f.page + 1 })}>{t.next}</Link>}
        </nav>
      )}
      {!f.q && !filtering && !f.type && f.page === 1 && (
        <section className="panel about">
          <JsonLd data={siteJsonLd()} />
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutBuy}</p>
          <p>{t.aboutSell}</p>
          <BrowseLinks t={t} lang={lang} />
          {/* A plain link: Next.js would preload /en, and opening /en switches the language. */}
          <p className="about-langs">
            {lang === 'lo' && <a href="/en" hrefLang="en">Used motorbikes for sale in Laos</a>}
            <span lang="th">ซื้อขายมอเตอร์ไซค์มือสองในลาว</span>
          </p>
        </section>
      )}
    </>
  );
}
