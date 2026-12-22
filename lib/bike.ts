import type { Currency } from './constants.ts';
import { formatMoney } from './money.ts';

/**
 * Every field is optional for sellers, but the listings and sales_log tables require model, year and price.
 * A listing without them stores these placeholders, so the database needs no change.
 * (Brand and province are stored as '' and engine size and mileage as 0 when missing.)
 * Never print these fields directly: use the helpers below, which return '' for a missing value.
 */
export const NO_MODEL = '-';
/** The lowest year the database accepts. It is never offered in the form, and "year from" filters leave it out. */
export const NO_YEAR = 1970;
/** The lowest price the database accepts. Price filters and price sorting leave it out. */
export const NO_PRICE = 1;

export function modelText(model: string): string {
  return model === NO_MODEL ? '' : model;
}

export function yearText(year: number): string {
  return year > NO_YEAR ? String(year) : '';
}

export function priceText(b: { price: number; currency: Currency }): string {
  return b.price > NO_PRICE ? formatMoney(b.price, b.currency) : '';
}

export function ccText(cc: number): string {
  return cc > 0 ? `${cc} cc` : '';
}

export function kmText(km: number, unit: string): string {
  return km > 0 ? `${km.toLocaleString('en-US')} ${unit}` : '';
}

/** Joins the parts that are known: ["125 cc", ""] becomes "125 cc". */
export function joinKnown(parts: string[]): string {
  return parts.filter(Boolean).join(' · ');
}

/** "Honda PCX 160", just "Honda" without a model, or "Motorbike" when neither is known. */
export function bikeName(b: { brand: string; model: string }, lang: 'lo' | 'en' = 'lo'): string {
  return [b.brand, modelText(b.model)].filter(Boolean).join(' ') || (lang === 'lo' ? 'ລົດຈັກ' : 'Motorbike');
}

/** "Honda PCX 160 2023", leaving out whatever the seller did not give. */
export function bikeTitle(b: { brand: string; model: string; year: number }, lang: 'lo' | 'en' = 'lo'): string {
  return [bikeName(b, lang), yearText(b.year)].filter(Boolean).join(' ');
}
