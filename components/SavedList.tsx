'use client';
import { Thumb } from './Photo';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Listing } from '@/lib/listings';
import { typeName } from '@/lib/constants';
import { bikeName, yearText } from '@/lib/bike';
import { formatMoney } from '@/lib/money';
import type { Lang, T } from '@/lib/i18n';
import { useSaved } from '@/lib/saved';
import { BikeIcon, PlusIcon, tintFor } from './Icons';
import { SaveButton } from './SaveButton';

export function SavedList({ t, lang }: { t: T; lang: Lang }) {
  const { ids } = useSaved();
  const [items, setItems] = useState<Listing[] | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    if (!key) { setItems([]); return; }
    let live = true;
    fetch(`/api/listings?ids=${encodeURIComponent(key)}`)
      .then((r) => r.json())
      .then((j) => { if (live) setItems(j.items ?? []); })
      .catch(() => { if (live) setItems([]); });
    return () => { live = false; };
  }, [key]);

  if (items === null) return <div className="empty">…</div>;
  const shown = items.filter((l) => ids.includes(l.id));
  if (shown.length === 0) return <div className="empty">{t.savedEmpty}</div>;
  return (
    <div className="grid">
      {shown.map((l) => (
        <article className="card" key={l.id}>
          <div className="thumb" style={{ background: tintFor(l.id) }}>
            {l.photos[0] ? <Thumb src={l.photos[0]} /> : <BikeIcon width="70%" strokeWidth={4} />}
          </div>
          <SaveButton id={l.id} labels={{ save: t.save, unsave: t.unsave }} />
          <div className="card-body">
            <span className="kicker">{[typeName(l.type, lang), yearText(l.year)].filter(Boolean).join(' · ')}</span>
            <Link href={`/bike/${l.id}`} className="card-title">{bikeName(l)}</Link>
            <div className="price-row">
              <span className="price" style={{ fontSize: 17 }}>{formatMoney(l.price, l.currency)}</span>
              <span className="plus" aria-hidden="true"><PlusIcon /></span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
