/**
 * Model and year are optional for sellers, but the listings and sales_log tables require both.
 * A listing without them stores these placeholders, so the database needs no change.
 * Never print `model` or `year` directly: use the helpers below, which turn a placeholder into ''.
 */
export const NO_MODEL = '-';
/** The lowest year the database accepts. It is never offered in the form, and "year from" filters leave it out. */
export const NO_YEAR = 1970;

export function modelText(model: string): string {
  return model === NO_MODEL ? '' : model;
}

export function yearText(year: number): string {
  return year > NO_YEAR ? String(year) : '';
}

/** "Honda PCX 160", or just "Honda" when the seller gave no model. */
export function bikeName(b: { brand: string; model: string }): string {
  return [b.brand, modelText(b.model)].filter(Boolean).join(' ');
}

/** "Honda PCX 160 2023", leaving out whatever the seller did not give. */
export function bikeTitle(b: { brand: string; model: string; year: number }): string {
  return [bikeName(b), yearText(b.year)].filter(Boolean).join(' ');
}
