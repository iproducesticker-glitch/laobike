'use client';
import { useEffect } from 'react';

const TAPPABLE = '.card, .cat, .thumbs button, .gal-slide, .btn, .back-btn, .bottom-nav a';

/**
 * Makes taps feel instant on phones. iOS Safari only shows :active styles when a touch listener exists,
 * and a tapped card should stay "pressed" while the next page loads.
 */
export function TapFeedback() {
  useEffect(() => {
    const noop = () => {};
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(TAPPABLE);
      if (!el) return;
      el.dataset.pressed = 'true';
      window.setTimeout(() => { delete el.dataset.pressed; }, 700);
    };
    document.addEventListener('touchstart', noop, { passive: true });
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('touchstart', noop);
      document.removeEventListener('click', onClick, true);
    };
  }, []);
  return null;
}
