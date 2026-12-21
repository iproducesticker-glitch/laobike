'use client';
import { useEffect, useRef, useState } from 'react';
import { thumbUrl } from '@/lib/photos';

/** Shows the small copy of a listing photo; falls back to the full photo for older uploads without one. */
export function Thumb({ src, alt = '', className, eager }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  const [url, setUrl] = useState(thumbUrl(src));
  const img = useRef<HTMLImageElement>(null);
  const fallback = () => { if (url !== src) setUrl(src); };
  // The image may fail before React is ready to hear about it (server-rendered pages).
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) fallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <img ref={img} src={url} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={fallback} />
  );
}
