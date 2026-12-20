import Link from 'next/link';
import { getPrefs } from '@/lib/prefs';
import { countLiveListings, filtersHref, parseFilters, searchListings, PAGE_SIZE } from '@/lib/listings';
import { BIKE_TYPES, BRANDS, FREE_LISTING_LIMIT, KM_STEPS, PRICE_STEPS, type Currency, PROVINCES, yearOptions } from '@/lib/constants';
import { formatMoney } from '@/lib/money';
import { ListingCard } from '@/components/ListingCard';
import { AutoSubmitSelect } from '@/components/AutoSubmitSelect';
import { SearchIcon } from '@/components/Icons';

export const dynamic = 'force-dynamic';

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { lang, t } = await getPrefs();
  const priceCur = (f_cur: string) => (f_cur || 'LAK') as Currency;
  const f = parseFilters(await searchParams);
  const [{ items, total, demo }, liveCount] = await Promise.all([searchListings(f), countLiveListings()]);
  const L = lang === 'lo' ? 1 : 2;
  const left = Math.max(0, FREE_LISTING_LIMIT - liveCount);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 640 }}>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroSub}</p>
          </div>
          <div className="free-box">
            <span>{t.freeLeft} {left.toLocaleString('en-US')} {t.freeUntil}</span>
            <div className="bar"><div style={{ width: Math.min(100, (liveCount / FREE_LISTING_LIMIT) * 100) + '%' }} /></div>
          </div>
        </div>

        {/* One GET form: the search box, province and every filter in the sidebar belong to it (form="f"). */}
        <form id="f" role="search" action="/" method="get" className="search">
          <label style={{ flex: '3 1 280px' }}>
            <span className="sr-only">{t.searchPh}</span>
            <input className="f" type="search" name="q" defaultValue={f.q} placeholder={t.searchPh} style={{ fontSize: 16 }} />
          </label>
          <label style={{ flex: '1 1 200px' }}>
            <span className="sr-only">{t.province}</span>
            <select className="f" name="province" defaultValue={f.province}>
              <option value="">{t.allProvinces}</option>
              {PROVINCES.map((p) => <option key={p[0]} value={p[0]}>{p[L]}</option>)}
            </select>
          </label>
          {f.type && <input type="hidden" name="type" value={f.type} />}
          <button type="submit" className="btn btn-primary" style={{ minHeight: 50, padding: '0 26px', fontSize: 16 }}>
            <SearchIcon />{t.searchBtn}
          </button>
        </form>

        {f.q && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--ink-2)' }}>
            {t.resultsFor} <strong style={{ color: 'var(--ink)' }}>“{f.q}”</strong>
            <Link className="pill" href={filtersHref({ ...f, q: '', page: 1 })}>× {t.clearSearch}</Link>
          </div>
        )}

        <nav className="chips" aria-label={t.type}>
          {[['', t.allTypes] as const, ...BIKE_TYPES.map((x) => [x[0], x[L]] as const)].map(([code, label]) => (
            <Link key={code} className="chip" aria-current={f.type === code} href={filtersHref({ ...f, type: code, page: 1 })}>{label}</Link>
          ))}
        </nav>
      </section>

      <div className="layout">
        <aside className="panel filters">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="h-sec">{t.filters}</h2>
            <Link href="/" style={{ fontWeight: 600, fontSize: 14 }}>{t.reset}</Link>
          </div>
          <label className="lb">{t.brand}
            <AutoSubmitSelect form="f" className="f" name="brand" defaultValue={f.brand}>
              <option value="">{t.all}</option>
              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.priceCur}
            <AutoSubmitSelect form="f" className="f" name="cur" defaultValue={f.cur}>
              <option value="">{t.all}</option>
              <option value="LAK">₭ LAK</option>
              <option value="USD">$ USD</option>
              <option value="THB">฿ THB</option>
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.maxPrice}
            <AutoSubmitSelect key={f.cur} form="f" className="f" name="maxPrice" defaultValue={f.maxPrice}>
              <option value="">{t.any}</option>
              {PRICE_STEPS[priceCur(f.cur)].map((v) => <option key={v} value={String(v)}>{formatMoney(v, priceCur(f.cur))}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.yearFrom}
            <AutoSubmitSelect form="f" className="f" name="minYear" defaultValue={f.minYear}>
              <option value="">{t.any}</option>
              {yearOptions().map((y) => <option key={y} value={y}>{y}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.engine}
            <AutoSubmitSelect form="f" className="f" name="cc" defaultValue={f.cc}>
              <option value="">{t.any}</option>
              <option value="s">≤ 115cc</option>
              <option value="m">116 – 160cc</option>
              <option value="l">&gt; 160cc</option>
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.maxKm}
            <AutoSubmitSelect form="f" className="f" name="maxKm" defaultValue={f.maxKm}>
              <option value="">{t.any}</option>
              {KM_STEPS.map((v) => <option key={v} value={String(v)}>{v.toLocaleString('en-US')} {t.km}</option>)}
            </AutoSubmitSelect>
          </label>
          <label className="lb">{t.papers}
            <AutoSubmitSelect form="f" className="f" name="papers" defaultValue={f.papers}>
              <option value="">{t.any}</option>
              <option value="full">{t.papersFull}</option>
              <option value="use">{t.papersUse}</option>
              <option value="raw">{t.papersRaw}</option>
            </AutoSubmitSelect>
          </label>
          <noscript><button form="f" type="submit" className="btn btn-primary">{t.apply}</button></noscript>
        </aside>

        <section className="results">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>
              {total.toLocaleString('en-US')} {t.bikes}
              {demo && <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', background: '#E9EDF0', borderRadius: 6, padding: '3px 8px', marginLeft: 8 }}>{t.sample}</span>}
            </h2>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--ink-2)' }}>{t.sort}
              <AutoSubmitSelect form="f" className="f" name="sort" defaultValue={f.sort} style={{ width: 'auto' }}>
                <option value="new">{t.sortNew}</option>
                <option value="low">{t.sortLow}</option>
                <option value="high">{t.sortHigh}</option>
                <option value="km">{t.sortKm}</option>
              </AutoSubmitSelect>
            </label>
          </div>
          {items.length === 0 && <div className="empty">{t.noResults}</div>}
          <div className="grid">
            {items.map((l) => <ListingCard key={l.id} l={l} t={t} lang={lang} />)}
          </div>
          {pages > 1 && (
            <nav className="pager" aria-label="Pages">
              {f.page > 1 && <Link className="btn" style={{ background: '#fff', border: '1px solid var(--line-2)' }} href={filtersHref({ ...f, page: f.page - 1 })}>{t.prev}</Link>}
              <span>{f.page} / {pages}</span>
              {f.page < pages && <Link className="btn" style={{ background: '#fff', border: '1px solid var(--line-2)' }} href={filtersHref({ ...f, page: f.page + 1 })}>{t.next}</Link>}
            </nav>
          )}
        </section>
      </div>
    </>
  );
}
