'use client';
import { useState, useTransition } from 'react';
import { supabaseBrowser } from '@/lib/supabase/browser';
import { MAX_PHOTOS } from '@/lib/constants';
import { DISTRICTS } from '@/lib/districts';
import type { T } from '@/lib/i18n';
import { createListing, updateListing, type NewListingInput } from '@/app/sell/actions';
import { normalizeLaoPhone } from '@/lib/phone';
import { LockIcon, PhotoIcon } from './Icons';
import { NumberField } from './NumberField';

type Opt = { v: string; label: string };

/** Shrinks a photo to at most 1600 px wide/high as JPEG, so uploads are quick on mobile data. */
async function shrink(file: File | Blob, max = 1600, quality = 0.82): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    return await new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej()), 'image/jpeg', quality));
  } catch {
    return file;
  }
}

type FormProps = {
  userId: string; t: T; brands: string[]; types: Opt[]; provinces: Opt[]; years: string[]; lang: 'lo' | 'en';
  /** When set, the form edits this listing (admin only) instead of posting a new one. */
  editId?: string;
  initial?: NewListingInput;
  /** The number given at sign-up, so the seller need not type it again. */
  defaultPhone?: string;
};

export function SellForm({ userId, t, brands, types, provinces, years, lang, editId, initial, defaultPhone = '' }: FormProps) {
  const [form, setForm] = useState<Omit<NewListingInput, 'photos'>>(() => {
    if (initial) { const { photos: _p, ...rest } = initial; return rest; }
    return {
      brand: '', model: '', type: 'scooter', year: '', cc: '', km: '', color: '', papers: 'full',
      desc: '', price: '', cur: 'LAK', prov: '', district: '', phone: defaultPhone,
    };
  });
  const [photos, setPhotos] = useState<string[]>(initial?.photos ?? []);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [pending, start] = useTransition();

  const setDigits = (k: 'price' | 'km') => (digits: string) => setForm((f) => ({ ...f, [k]: digits }));

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setError('');
    const supabase = supabaseBrowser();
    const added: string[] = [];
    for (const file of Array.from(files).slice(0, MAX_PHOTOS - photos.length)) {
      if (!file.type.startsWith('image/')) continue;
      const blob = await shrink(file);
      const id = `${userId}/${crypto.randomUUID()}`;
      const path = `${id}.jpg`;
      const opts = { contentType: 'image/jpeg', cacheControl: '31536000' };
      const { error: upErr } = await supabase.storage.from('bike-photos').upload(path, blob, opts);
      if (upErr) { setError(t.photoError); continue; }
      // Small copy for lists, so the home page loads quickly on mobile data. Optional: cards fall back to the full photo.
      await supabase.storage.from('bike-photos').upload(`${id}_t.jpg`, await shrink(blob, 480, 0.75), opts);
      added.push(supabase.storage.from('bike-photos').getPublicUrl(path).data.publicUrl);
    }
    setPhotos((p) => [...p, ...added].slice(0, MAX_PHOTOS));
    setUploading(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.phone.trim() && !normalizeLaoPhone(form.phone)) { setError(t.formError); return; }
    start(async () => {
      const r = editId ? await updateListing(editId, { ...form, photos }) : await createListing({ ...form, photos });
      if (r?.error === 'auth') window.location.href = `/signin?next=${editId ? `/admin/edit/${editId}` : '/sell'}`;
      else if (r?.error === 'invalid') setError(t.formError);
      else if (r?.error === 'limit') setError(t.tooManyPosts);
      else if (r?.error) setError(t.saveError);
    });
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <section className="panel section">
        <h2 className="h-sec">1. {t.photos}</h2>
        <label className="drop">
          <PhotoIcon />
          <span style={{ fontWeight: 600 }}>{uploading ? t.uploading : t.dropPhotos}</span>
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t.photoHint}</span>
          <input type="file" accept="image/*" multiple className="sr-only" disabled={uploading || photos.length >= MAX_PHOTOS} onChange={(e) => { addPhotos(e.target.files); e.target.value = ''; }} />
        </label>
        {photos.length > 0 && (
          <div className="previews">
            {photos.map((p) => (
              <figure key={p}>
                <img src={p} alt="" />
                <button type="button" aria-label={t.removePhoto} onClick={() => setPhotos((x) => x.filter((y) => y !== p))}>×</button>
              </figure>
            ))}
          </div>
        )}
      </section>

      <section className="panel section">
        <h2 className="h-sec">2. {t.bikeInfo}</h2>
        <div className="form-grid">
          <label className="lb">{t.brand}<select className="f" value={form.brand} onChange={set('brand')}><option value="">{t.notGiven}</option>{brands.map((b) => <option key={b}>{b}</option>)}</select></label>
          <label className="lb">{t.model}<input className="f" maxLength={80} value={form.model} onChange={set('model')} placeholder="Click 125i" /></label>
          <label className="lb">{t.type}<select className="f" value={form.type} onChange={set('type')}>{types.map((o) => <option key={o.v} value={o.v}>{o.label}</option>)}</select></label>
          <label className="lb">{t.year}<select className="f" value={form.year} onChange={set('year')}><option value="">{t.notGiven}</option>{years.map((y) => <option key={y}>{y}</option>)}</select></label>
          <label className="lb">{t.engineCc}<input className="f" type="number" inputMode="numeric" min={0} max={3000} value={form.cc} onChange={set('cc')} placeholder="125" /></label>
          <label className="lb">{t.mileage}<NumberField className="f" value={form.km} onChange={setDigits('km')} maxDigits={7} placeholder="15,000" /></label>
          <label className="lb">{t.color}<input className="f" maxLength={40} value={form.color} onChange={set('color')} /></label>
          <label className="lb">{t.papers}
            <select className="f" value={form.papers} onChange={set('papers')}>
              <option value="full">{t.papersFull}</option>
              <option value="use">{t.papersUse}</option>
              <option value="raw">{t.papersRaw}</option>
            </select>
          </label>
        </div>
        <label className="lb">{t.description}<textarea className="f" rows={4} maxLength={3000} value={form.desc} onChange={set('desc')} placeholder={t.descPh} style={{ resize: 'vertical' }} /></label>
      </section>

      <section className="panel section">
        <h2 className="h-sec">3. {t.priceLoc}</h2>
        <div className="form-grid">
          <label className="lb">{t.price}<NumberField className="f" value={form.price} onChange={setDigits('price')} placeholder="25,000,000" />
            {Number(form.price) >= 1_000_000 && (
              <small className="hint">= {(Number(form.price) / 1_000_000).toLocaleString('en-US', { maximumFractionDigits: 2 })} {t.million} {form.cur}</small>
            )}</label>
          <label className="lb">{t.currency}
            <select className="f" value={form.cur} onChange={set('cur')}>
              <option value="LAK">₭ LAK</option><option value="USD">$ USD</option><option value="THB">฿ THB</option>
            </select>
          </label>
          <label className="lb">{t.province}<select className="f" value={form.prov} onChange={(e) => setForm((f) => ({ ...f, prov: e.target.value, district: '' }))}><option value="">{t.notGiven}</option>{provinces.map((o) => <option key={o.v} value={o.v}>{o.label}</option>)}</select></label>
          <label className="lb">{t.district}<select className="f" value={form.district} onChange={set('district')}>
            <option value="">{t.chooseDistrict}</option>
            {(DISTRICTS[form.prov] ?? []).map(([lo, en]) => <option key={lo} value={lo}>{lang === 'lo' ? lo : en}</option>)}
          </select></label>
        </div>
      </section>

      <section className="panel section">
        <h2 className="h-sec">4. {t.contactWa}</h2>
        <label className="lb">{t.waNumber}
          <span style={{ display: 'flex', gap: 8 }}>
            <span className="f" style={{ width: 'auto', display: 'flex', alignItems: 'center', background: 'var(--bg)' }}>+856</span>
            <input className="f" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="20 XXXX XXXX" />
          </span>
        </label>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', display: 'flex', gap: 8, alignItems: 'flex-start' }}><LockIcon />{t.waHidden}</p>
        {!editId && !form.phone.trim() && <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>{normalizeLaoPhone(defaultPhone) ? t.waFromAccount : t.waMissing}</p>}
      </section>

      {error && <div className="alert" role="alert">{error}</div>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <button type="submit" className="btn btn-primary" disabled={pending || uploading} style={{ minHeight: 52, padding: '0 28px', fontSize: 16 }}>
          {editId ? (pending ? t.savingChanges : t.saveChanges) : (pending ? t.publishing : t.publish)}
        </button>
        {!editId && <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t.publishNote}</span>}
      </div>
    </form>
  );
}
