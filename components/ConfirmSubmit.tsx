'use client';
/** A submit button that asks for confirmation first. */
export function ConfirmSubmit({ label, confirm, className, style }: { label: string; confirm: string; className?: string; style?: React.CSSProperties }) {
  return (
    <button type="submit" className={className} style={style} onClick={(e) => { if (!window.confirm(confirm)) e.preventDefault(); }}>
      {label}
    </button>
  );
}
