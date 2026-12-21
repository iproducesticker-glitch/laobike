import Link from 'next/link';
import type { Listing } from '@/lib/listings';
import { typeName } from '@/lib/constants';
import { formatMoney } from '@/lib/money';
import { type Lang, type T } from '@/lib/i18n';
import { BikeIcon, PlusIcon, tintFor } from './Icons';
import { SaveButton } from './SaveButton';
import { Thumb } from './Photo';

export function ListingCard({ l, t, lang }: { l: Listing; t: T; lang: Lang }) {
  const isNew = Date.now() - new Date(l.created_at).getTime() < 36 * 3600 * 1000;
  return (
    <article className="card">
      <div className="thumb" style={{ background: tintFor(l.id) }}>
        {l.photos[0] ? <Thumb src={l.photos[0]} /> : <BikeIcon width="70%" strokeWidth={4} />}
        {isNew && <span className="tag tag-new" style={{ right: 8, top: 8 }}>{t.new}</span>}
      </div>
      <SaveButton id={l.id} labels={{ save: t.save, unsave: t.unsave }} />
      <div className="card-body">
        <span className="kicker">{typeName(l.type, lang)} · {l.year}</span>
        <Link href={`/bike/${l.id}`} className="card-title">{l.brand} {l.model}</Link>
        <span className="meta">{l.cc}cc · {l.km.toLocaleString('en-US')} {t.km}</span>
        <div className="price-row">
          <span className="price" style={{ fontSize: 17 }}>{formatMoney(l.price, l.currency)}</span>
          <span className="plus" aria-hidden="true"><PlusIcon /></span>
        </div>
      </div>
    </article>
  );
}
