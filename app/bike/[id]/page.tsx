import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPrefs } from '@/lib/prefs';
import { getListing } from '@/lib/listings';
import { getUser, isAdmin } from '@/lib/auth';
import { provinceName, typeName } from '@/lib/constants';
import { bikeTitle, ccText, joinKnown, kmText, modelText, priceText, yearText } from '@/lib/bike';
import { papersLabel, timeAgo } from '@/lib/i18n';
import { maskedPhone } from '@/lib/phone';
import { bikeJsonLd, bikePageDescription, bikePageTitle, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { LANDINGS, landingHeading, landingHref } from '@/lib/landing';
import { Gallery } from '@/components/Gallery';
import { districtName } from '@/lib/districts';
import { RevealPhone } from '@/components/RevealPhone';
import { SaveButton } from '@/components/SaveButton';
import { CheckIcon, tintFor } from '@/components/Icons';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await getListing((await params).id);
  if (!l) notFound();
  const title = bikePageTitle(l);
  return { title, ...pageMeta({ title, description: bikePageDescription(l), path: `/bike/${l.id}`, image: l.photos[0] }) };
}

export default async function BikePage({ params, searchParams }: Props) {
  const { lang, t } = await getPrefs();
  const { id } = await params;
  const sp = await searchParams;
  const posted = sp.posted === '1';
  const edited = sp.edited === '1';
  const [l, user] = await Promise.all([getListing(id), getUser()]);
  const admin = isAdmin(user);

  if (!l) notFound();

  const title = bikeTitle(l, lang);
  const related = LANDINGS.filter((x) => l[x.kind] === x.value);
  const parent = related.find((x) => x.kind === 'brand') ?? related[0];
  const specs: [string, string][] = [
    [t.brand, l.brand || t.notGiven],
    [t.model, modelText(l.model) || t.notGiven],
    [t.yr, yearText(l.year) || t.notGiven],
    [t.typeK, typeName(l.type, lang)],
    [t.engineCc, ccText(l.cc) || t.notGiven],
    [t.mileage, kmText(l.km, t.km) || t.notGiven],
    [t.papersK, papersLabel(t, l.papers)],
    [t.province, joinKnown([provinceName(l.province, lang), l.district ? districtName(l.province, l.district, lang) : '']) || t.notGiven],
  ];
  if (l.color) specs.push([t.colorK, l.color]);

  return (
    <>
      <JsonLd data={bikeJsonLd(l)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'LaoBike', path: '/' },
          ...(parent ? [{ name: landingHeading(parent, 'lo'), path: landingHref(parent) }] : []),
          { name: bikeTitle(l), path: `/bike/${l.id}` },
        ])}
      />
      {posted && (
        <div className="banner banner-ok" role="status" style={{ borderRadius: 12, border: '1px solid #B7DFC3', marginBottom: 16 }}>
          <div className="wrap"><CheckIcon />{t.toastPosted}</div>
        </div>
      )}
      {edited && (
        <div className="banner banner-ok" role="status" style={{ borderRadius: 12, border: '1px solid #B7DFC3', marginBottom: 16 }}>
          <div className="wrap"><CheckIcon />{t.toastEdited}</div>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <Link href="/" className="back-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>{t.back}</Link>
        {admin && <Link href={`/admin/edit/${l.id}`} className="btn btn-primary" style={{ minHeight: 40, padding: '0 18px', borderRadius: 999 }}>✎ {t.edit}</Link>}
      </div>
      <div className="detail">
        <div className="detail-main">
          <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Gallery photos={l.photos} tint={tintFor(l.id)} alt={title} />
            <SaveButton id={l.id} labels={{ save: t.save, unsave: t.unsave }} />
          </div>
          <section className="panel" style={{ padding: 20 }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>{t.specs}</h2>
            <div className="specs">
              {specs.map(([k, v]) => <div className="spec" key={k}><span>{k}</span><span>{v}</span></div>)}
            </div>
          </section>
          {l.description && (
            <section className="panel" style={{ padding: 20 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{t.description}</h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: 'var(--ink-2)', whiteSpace: 'pre-line' }}>{l.description}</p>
            </section>
          )}
        </div>

        <aside className="detail-side">
          <section className="panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.3 }}>{title}</h1>
            <span className="price" style={{ fontSize: 28 }}>{priceText(l) || t.noPrice}</span>
            <span style={{ fontSize: 14, color: 'var(--ink-2)' }}>{joinKnown([provinceName(l.province, lang), `${t.posted} ${timeAgo(t, lang, l.created_at)}`])}</span>
          </section>
          <section className="panel contact">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="avatar" style={{ width: 44, height: 44, background: '#DCEBEE', fontSize: 18 }}>{l.seller_name.slice(0, 1)}</span>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 600 }}>{l.seller_name}</span>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>{l.seller_provider === 'email' ? t.viaEmail : t.viaGoogle}</span>
              </div>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-2)' }}>{t.contactWa}</span>
            {l.phone_last2 ? (
              <RevealPhone
                id={l.id}
                masked={maskedPhone(l.phone_last2)}
                reveals={l.reveals}
                labels={{ reveal: t.reveal, openWa: t.openWa, revealed: t.revealed, times: t.times, error: t.error, tooMany: t.tooManyReveals }}
              />
            ) : (
              <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>{t.noContact}</p>
            )}
          </section>
          <section className="safety">
            <strong>{t.safetyTitle}</strong>
            <p style={{ margin: '6px 0 0', whiteSpace: 'pre-line' }}>{t.safety}</p>
          </section>
        </aside>
      </div>
      {related.length > 0 && (
        <nav className="browse" aria-label={t.seeMore}>
          <strong>{t.seeMore}</strong>
          {related.map((x) => <Link key={x.slug} className="pill" href={landingHref(x)}>{landingHeading(x, lang)}</Link>)}
        </nav>
      )}
    </>
  );
}
