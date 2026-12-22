import { PROVINCES, BIKE_TYPES } from './constants.ts';
import { modelText, yearText } from './bike.ts';
import { districtName } from './districts.ts';

/** Lower-case and keep only latin letters, digits and Lao script; everything else becomes a space. */
export function normalize(text: string): string {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\u0E80-\u0EFF]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Split a search box value into tokens. "Honda PCX-160" → ["honda", "pcx", "160"]. */
export function searchTokens(query: string): string[] {
  return Array.from(new Set(normalize(query).split(' ').filter(Boolean))).slice(0, 8);
}

export interface SearchableBike {
  brand: string;
  model: string;
  year: number;
  cc: number;
  type: string;
  province: string;
  district?: string | null;
  color?: string | null;
}

/**
 * The text a listing is matched against. Every search token must appear somewhere in it,
 * so "honda", "pcx", "160", "pcx160" and "honda pcx 160" all find a Honda PCX 160.
 */
export function buildSearchText(b: SearchableBike): string {
  const model = modelText(b.model);
  const modelJoined = model.replace(/[\s-]+/g, '');
  const prov = PROVINCES.find((p) => p[0] === b.province);
  const type = BIKE_TYPES.find((t) => t[0] === b.type);
  const parts = [
    b.brand,
    model,
    modelJoined,
    b.brand + modelJoined,
    b.cc ? `${b.cc} ${b.cc}cc` : '',
    yearText(b.year),
    b.color ?? '',
    type ? `${type[1]} ${type[2]}` : '',
    prov ? `${prov[1]} ${prov[2]}` : '',
    b.district ? `${b.district} ${districtName(b.province, b.district, 'en')}` : '',
  ];
  return ' ' + normalize(parts.join(' ')) + ' ';
}

export function matchesTokens(searchText: string, tokens: string[]): boolean {
  return tokens.every((t) => searchText.includes(t));
}
