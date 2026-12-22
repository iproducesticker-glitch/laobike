export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#0A5CFF" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="43" r="9" />
        <circle cx="46" cy="43" r="9" />
        <path d="M18 43l11-15M20 17h7l5 11h12l4 15" />
      </g>
    </svg>
  );
}

export function BikeIcon({ width = '62%', strokeWidth = 4 }: { width?: string; strokeWidth?: number }) {
  return (
    <svg width={width} viewBox="0 0 120 70" aria-hidden="true" fill="none" stroke="#13222B" strokeOpacity=".55" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="50" r="15" />
      <circle cx="96" cy="50" r="15" />
      <path d="M24 50l20-26h26l10 12h16l-8 14M70 24l-6-12H52M44 24l10 26h28" />
    </svg>
  );
}

const common = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const PlusIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.5" {...common}><path d="M12 5v14M5 12h14" /></svg>);
export const SearchIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.5" {...common}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>);
export const EyeIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" {...common}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>);
export const ChatIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" {...common}><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" /></svg>);
export const ClockIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2" {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const CheckIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.5" {...common}><path d="M5 12l5 5L20 7" /></svg>);
export const LockIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2" {...common} style={{ flex: 'none', marginTop: 2 }}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>);
export const PhotoIcon = () => (<svg width="32" height="32" viewBox="0 0 24 24" strokeWidth="2" {...common} stroke="#0F4C5C"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M21 17l-5-5-8 7" /></svg>);
export const MailIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2" {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);

export const TINTS = ['#E8EFFF', '#E6F6F3', '#FFF1E3', '#F1EBFF', '#E9F3FF', '#FDEBEF'];
export function tintFor(id: string): string {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TINTS[h % TINTS.length];
}

export const HeartIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.2" {...common}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>);
export const FilterIcon = () => (<svg width="22" height="22" viewBox="0 0 24 24" strokeWidth="2" {...common}><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>);

/** Colourful tiles for the bike-type shortcuts on the home page. */
export function CategoryIcon({ code }: { code: string }) {
  const c: Record<string, [string, string]> = { '': ['#E8EFFF', '#1D5BFF'], scooter: ['#E3F7F2', '#0E9F7E'], manual: ['#FFF1E3', '#F07A12'], sport: ['#FDE8EC', '#E0294F'], big: ['#F1EBFF', '#7A4DF0'] };
  const [bg, fg] = c[code] ?? c[''];
  return (
    <span className="cat-ic" style={{ background: bg }}>
      {code === '' ? (
        <svg width="28" height="28" viewBox="0 0 24 24" fill={fg} aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2.5" /><rect x="13" y="3" width="8" height="8" rx="2.5" opacity=".6" /><rect x="3" y="13" width="8" height="8" rx="2.5" opacity=".6" /><rect x="13" y="13" width="8" height="8" rx="2.5" /></svg>
      ) : (
        <svg width="34" height="34" viewBox="0 0 48 32" aria-hidden="true" fill="none" stroke={fg} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="22" r="7" fill={bg} /><circle cx="38" cy="22" r="7" fill={bg} />
          {code === 'scooter' && <path d="M10 22h14l4-10h6l4 10M28 12l-2-6h-4" />}
          {code === 'manual' && <path d="M10 22l8-10h10l4 5h6M28 12l-3-6h-5M18 12l5 10h8" />}
          {code === 'sport' && <path d="M10 22l9-11 12 1 7 10M19 11l6-5h7l-1 6" />}
          {code === 'big' && <path d="M10 22l7-12h13l8 12M17 10l-2-5M30 10l4-4M20 16h10" />}
        </svg>
      )}
    </span>
  );
}

export function PasswordEye({ off }: { off: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}
