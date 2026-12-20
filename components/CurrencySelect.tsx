'use client';
import { setCurrency } from '@/app/actions/prefs';

export function CurrencySelect({ value, label }: { value: string; label: string }) {
  return (
    <form action={setCurrency} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
      <label htmlFor="cur">{label}</label>
      <select id="cur" name="cur" className="cur-select" defaultValue={value} onChange={(e) => e.currentTarget.form?.requestSubmit()}>
        <option value="LAK">₭ LAK</option>
        <option value="USD">$ USD</option>
        <option value="THB">฿ THB</option>
      </select>
      <noscript><button type="submit">OK</button></noscript>
    </form>
  );
}
