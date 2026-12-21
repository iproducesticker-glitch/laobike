'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BikeIcon } from './Icons';
import { Thumb } from './Photo';

/** Swipeable photo gallery: photos keep their proportions, tap opens full screen, tap again closes. */
export function Gallery({ photos, tint, alt }: { photos: string[]; tint: string; alt: string }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const fullTrack = useRef<HTMLDivElement>(null);

  const onScroll = useCallback((el: HTMLDivElement | null) => {
    if (!el || !el.clientWidth) return;
    const n = Math.round(el.scrollLeft / el.clientWidth);
    setI((cur) => (cur === n ? cur : n));
  }, []);

  const goTo = useCallback((n: number, smooth = true) => {
    const el = open ? fullTrack.current : track.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    setI(n);
  }, [open]);

  // Full screen: start at the current photo, lock page scroll, close with Esc, arrows to move.
  useEffect(() => {
    if (!open) {
      track.current?.scrollTo({ left: i * (track.current?.clientWidth ?? 0) });
      return;
    }
    const el = fullTrack.current;
    if (el) el.scrollLeft = i * el.clientWidth;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') goTo(Math.min(photos.length - 1, i + 1));
      if (e.key === 'ArrowLeft') goTo(Math.max(0, i - 1));
    };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', key); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (photos.length === 0) {
    return (
      <div className="gallery-main gallery-empty" style={{ background: tint }}>
        <BikeIcon width="55%" strokeWidth={3} />
      </div>
    );
  }

  const counter = photos.length > 1 && <span className="gal-count">{i + 1} / {photos.length}</span>;

  return (
    <>
      <div className="gallery-main">
        <div className="gal-track" ref={track} onScroll={(e) => onScroll(e.currentTarget)}>
          {photos.map((p, n) => (
            <button key={p} type="button" className="gal-slide" onClick={() => setOpen(true)} aria-label={`${alt} ${n + 1}`}>
              <img src={p} alt={n === 0 ? alt : ''} loading={n === 0 ? 'eager' : 'lazy'} draggable={false} />
            </button>
          ))}
        </div>
        {counter}
        {photos.length > 1 && (
          <div className="gal-dots" aria-hidden>
            {photos.map((p, n) => <span key={p} data-on={n === i} />)}
          </div>
        )}
      </div>
      {photos.length > 1 && (
        <div className="thumbs">
          {photos.map((p, n) => (
            <button key={p} type="button" aria-current={n === i} aria-label={`${n + 1} / ${photos.length}`} onClick={() => goTo(n)}>
              <Thumb src={p} />
            </button>
          ))}
        </div>
      )}
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt}>
          <div className="gal-track" ref={fullTrack} onScroll={(e) => onScroll(e.currentTarget)}>
            {photos.map((p, n) => (
              <button key={p} type="button" className="gal-slide" onClick={() => setOpen(false)} aria-label="Close">
                <img src={p} alt={n === i ? alt : ''} draggable={false} />
              </button>
            ))}
          </div>
          <button type="button" className="lightbox-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
          {counter}
        </div>
      )}
    </>
  );
}
