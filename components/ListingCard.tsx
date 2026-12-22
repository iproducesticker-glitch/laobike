import Link from 'next/link';
import type { Listing } from '@/lib/listings';
import { provinceName, typeName } from '@/lib/constants';
import { bikeName, ccText, joinKnown, kmText, priceText, yearText } from '@/lib/bike';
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
        <span className="kicker">{joinKnown([typeName(l.type, lang), yearText(l.year)])}</span>
        <Link href={`/bike/${l.id}`} className="card-title">{bikeName(l, lang)}</Link>
        {(l.cc > 0 || l.km > 0) && <span className="meta">{joinKnown([ccText(l.cc), kmText(l.km, t.km)])}</span>}
        {l.province && (
          <span className="loc">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            <span>{provinceName(l.province, lang)}</span>
          </span>
        )}
        <div className="price-row">
          <span className="price" style={{ fontSize: 17 }}>{priceText(l) || t.noPrice}</span>
          <span className="plus" aria-hidden="true"><PlusIcon /></span>
        </div>
      </div>
    </article>
  );
}
