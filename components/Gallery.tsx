'use client';
import { useState } from 'react';
import { BikeIcon } from './Icons';

export function Gallery({ photos, tint, alt }: { photos: string[]; tint: string; alt: string }) {
  const [i, setI] = useState(0);
  if (photos.length === 0) {
    return (
      <div className="gallery-main" style={{ background: tint }}>
        <BikeIcon width="55%" strokeWidth={3} />
      </div>
    );
  }
  return (
    <>
      <div className="gallery-main" style={{ background: tint }}>
        <img src={photos[i]} alt={alt} />
        <span className="tag" style={{ right: 14, bottom: 14, fontSize: 13 }}>{i + 1} / {photos.length}</span>
      </div>
      {photos.length > 1 && (
        <div className="thumbs">
          {photos.map((p, n) => (
            <button key={p} type="button" aria-current={n === i} aria-label={`${n + 1} / ${photos.length}`} onClick={() => setI(n)}>
              <img src={p} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
