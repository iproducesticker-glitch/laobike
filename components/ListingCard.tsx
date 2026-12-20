import Link from 'next/link';
import type { Listing } from '@/lib/listings';
import type { Currency } from '@/lib/constants';
import { provinceName } from '@/lib/constants';
import { formatMoney } from '@/lib/money';
import { timeAgo, type Lang, type T } from '@/lib/i18n';
import { BikeIcon, tintFor } from './Icons';

export function ListingCard({ l, t, lang, currency }: { l: Listing; t: T; lang: Lang; currency: Currency }) {
  const isNew = Date.now() - new Date(l.created_at).getTime() < 36 * 3600 * 1000;
  return (
    <Link href={`/bike/${l.id}`} className="card">
      <div className="thumb" style={{ background: tintFor(l.id) }}>
        {l.photos[0] ? <img src={l.photos[0]} alt="" loading="lazy" /> : <BikeIcon />}
        <span className="tag" style={{ left: 10, bottom: 10 }}>{l.photos.length} {t.photosN}</span>
        {isNew && <span className="tag tag-new" style={{ left: 10, top: 10 }}>{t.new}</span>}
      </div>
      <div className="card-body">
        <span className="card-title">{l.brand} {l.model}</span>
        <span className="price" style={{ fontSize: 19 }}>{formatMoney(l.price_lak, currency)}</span>
        <span className="meta">{l.year} · {l.cc}cc · {l.km.toLocaleString('en-US')} {t.km}</span>
        <span className="card-foot"><span>{provinceName(l.province, lang)}</span><span>{timeAgo(t, lang, l.created_at)}</span></span>
      </div>
    </Link>
  );
}
