import { RATES, type Currency } from './constants.ts';

export function toLak(price: number, cur: Currency): number {
  return Math.round(price * RATES[cur]);
}

export function formatMoney(lak: number, cur: Currency): string {
  const v = Math.round(lak / RATES[cur]).toLocaleString('en-US');
  if (cur === 'USD') return '$' + v;
  if (cur === 'THB') return '฿' + v;
  return v + ' ₭';
}
