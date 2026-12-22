export type Currency = 'LAK' | 'USD' | 'THB';
export const CURRENCIES: Currency[] = ['LAK', 'USD', 'THB'];

/** How the visitor's language choice is remembered (cookie "lang"). */
export const LANG_COOKIE = { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' } as const;

/** Posting is free until this many listings exist. */
export const FREE_LISTING_LIMIT = 1000;

export const MAX_PHOTOS = 10;
export const MAX_POSTS_PER_DAY = 10;

export const PROVINCES: [code: string, lo: string, en: string][] = [
  ['vtc', 'ນະຄອນຫຼວງວຽງຈັນ', 'Vientiane Capital'],
  ['vtp', 'ແຂວງວຽງຈັນ', 'Vientiane Province'],
  ['lpb', 'ຫຼວງພະບາງ', 'Luang Prabang'],
  ['svk', 'ສະຫວັນນະເຂດ', 'Savannakhet'],
  ['cps', 'ຈຳປາສັກ', 'Champasak'],
  ['xyb', 'ໄຊຍະບູລີ', 'Xaiyabouli'],
  ['odx', 'ອຸດົມໄຊ', 'Oudomxay'],
  ['bk', 'ບໍ່ແກ້ວ', 'Bokeo'],
  ['lnt', 'ຫຼວງນ້ຳທາ', 'Luang Namtha'],
  ['psl', 'ຜົ້ງສາລີ', 'Phongsaly'],
  ['hp', 'ຫົວພັນ', 'Houaphanh'],
  ['xk', 'ຊຽງຂວາງ', 'Xiangkhouang'],
  ['bkx', 'ບໍລິຄຳໄຊ', 'Bolikhamxay'],
  ['km', 'ຄຳມ່ວນ', 'Khammouane'],
  ['slv', 'ສາລະວັນ', 'Salavan'],
  ['sk', 'ເຊກອງ', 'Sekong'],
  ['atp', 'ອັດຕະປື', 'Attapeu'],
  ['xsb', 'ໄຊສົມບູນ', 'Xaisomboun'],
];

export const BIKE_TYPES: [code: string, lo: string, en: string][] = [
  ['scooter', 'ລົດອັດຕະໂນມັດ', 'Scooter'],
  ['manual', 'ລົດເກຍ', 'Manual / underbone'],
  ['sport', 'ລົດສະປອດ', 'Sport'],
  ['big', 'ລົດໃຫຍ່ 250cc+', 'Big bike 250cc+'],
];

export const BRANDS = ['Honda', 'Yamaha', 'Suzuki', 'Kawasaki', 'Vespa', 'GPX', 'Kolao', 'Other'];

export type Papers = 'full' | 'use' | 'raw';
export const PAPERS: Papers[] = ['full', 'use', 'raw'];

export const CC_BANDS: Record<string, [number, number]> = { s: [0, 115], m: [116, 160], l: [161, 99999] };

/** "Max price" filter steps, in each currency. Prices are never converted between currencies. */
export const PRICE_STEPS: Record<Currency, number[]> = {
  LAK: [10e6, 20e6, 30e6, 50e6, 80e6, 150e6],
  USD: [500, 1000, 1500, 2500, 4000, 7000],
  THB: [15000, 30000, 50000, 80000, 120000, 250000],
};
export const KM_STEPS = [5000, 10000, 20000, 30000, 50000];

export function yearOptions(): string[] {
  const now = new Date().getFullYear();
  return Array.from({ length: 20 }, (_, i) => String(now - i));
}

export function provinceName(code: string, lang: 'lo' | 'en'): string {
  const p = PROVINCES.find((x) => x[0] === code);
  return p ? (lang === 'lo' ? p[1] : p[2]) : '';
}

export function typeName(code: string, lang: 'lo' | 'en'): string {
  const p = BIKE_TYPES.find((x) => x[0] === code);
  return p ? (lang === 'lo' ? p[1] : p[2]) : '';
}
