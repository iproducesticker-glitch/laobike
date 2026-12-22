'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ic = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
const icons = {
  home: <svg width="20" height="20" viewBox="0 0 24 24" {...ic}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>,
  sell: <svg width="20" height="20" viewBox="0 0 24 24" {...ic}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M12 8v8M8 12h8" /></svg>,
  saved: <svg width="20" height="20" viewBox="0 0 24 24" {...ic}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>,
  account: <svg width="20" height="20" viewBox="0 0 24 24" {...ic}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>,
};

export function BottomNav({ labels }: { labels: { home: string; sell: string; saved: string; account: string } }) {
  const path = usePathname();
  const items = [
    { href: '/', key: 'home' as const, on: path === '/' || path === '/en' || path.startsWith('/bike') || path.startsWith('/motorbikes') },
    { href: '/sell', key: 'sell' as const, on: path.startsWith('/sell') },
    { href: '/saved', key: 'saved' as const, on: path.startsWith('/saved') },
    { href: '/me', key: 'account' as const, on: path.startsWith('/me') || path.startsWith('/signin') || path.startsWith('/admin') },
  ];
  return (
    <nav className="bottom-nav" aria-label="Main">
      {items.map((i) => (
        <Link key={i.key} href={i.href} aria-current={i.on ? 'page' : undefined} aria-label={labels[i.key]}>
          {icons[i.key]}<span className="lbl">{labels[i.key]}</span>
        </Link>
      ))}
    </nav>
  );
}
