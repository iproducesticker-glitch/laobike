export function LogoMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#F59F00" />
      <circle cx="11" cy="23" r="5" fill="none" stroke="#0F4C5C" strokeWidth="2.5" />
      <circle cx="26" cy="23" r="5" fill="none" stroke="#0F4C5C" strokeWidth="2.5" />
      <path d="M11 23l6-8h6l3 8M17 15l-2-4h-3" fill="none" stroke="#0F4C5C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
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

export const TINTS = ['#E3EEF1', '#F3EBDD', '#E7EEE3', '#EEE6F0', '#E9ECF5', '#F4E4E1'];
export function tintFor(id: string): string {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TINTS[h % TINTS.length];
}
