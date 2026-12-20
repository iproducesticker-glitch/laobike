import type { Currency } from './constants.ts';

/** Shows a price in the currency the seller chose. No conversion. */
export function formatMoney(price: number, cur: Currency): string {
  const v = Math.round(price).toLocaleString('en-US');
  if (cur === 'USD') return '$' + v;
  if (cur === 'THB') return '฿' + v;
  return v + ' ₭';
}
