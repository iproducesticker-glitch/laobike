'use client';
import { useLayoutEffect, useRef } from 'react';

const group = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/**
 * A number box that shows thousands separators (70,000,000) while keeping the caret where the person is typing,
 * so fixing a digit in the middle works. `value` and `onChange` carry digits only.
 */
export function NumberField({ value, onChange, maxDigits = 13, ...rest }:
  { value: string; onChange: (digits: string) => void; maxDigits?: number } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'>) {
  const ref = useRef<HTMLInputElement>(null);
  const caretDigits = useRef<number | null>(null); // digits left of the caret, to restore after formatting

  useLayoutEffect(() => {
    const el = ref.current;
    const n = caretDigits.current;
    if (!el || n === null || document.activeElement !== el) return;
    caretDigits.current = null;
    let pos = 0;
    for (let seen = 0; pos < el.value.length && seen < n; pos++) if (/\d/.test(el.value[pos])) seen++;
    el.setSelectionRange(pos, pos);
  });

  return (
    <input
      {...rest}
      ref={ref}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={group(value)}
      onKeyDown={(e) => {
        // Backspace just after a comma deletes the digit before it.
        const el = e.currentTarget;
        const at = el.selectionStart ?? 0;
        if (e.key === 'Backspace' && at === el.selectionEnd && at > 0 && el.value[at - 1] === ',') {
          e.preventDefault();
          const left = el.value.slice(0, at - 1).replace(/\D/g, '');
          caretDigits.current = Math.max(0, left.length - 1);
          onChange((left.slice(0, -1) + el.value.slice(at).replace(/\D/g, '')).replace(/^0+(?=\d)/, ''));
        }
        rest.onKeyDown?.(e);
      }}
      onChange={(e) => {
        const raw = e.target.value;
        const before = raw.slice(0, e.target.selectionStart ?? raw.length).replace(/\D/g, '');
        const digits = raw.replace(/\D/g, '').slice(0, maxDigits);
        const trimmed = digits.replace(/^0+(?=\d)/, '');
        caretDigits.current = Math.max(0, Math.min(before.length - (digits.length - trimmed.length), trimmed.length));
        onChange(trimmed);
      }}
    />
  );
}
