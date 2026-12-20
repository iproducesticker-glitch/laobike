import type { Listing } from './listings.ts';
import type { Papers } from './constants.ts';

// Sample bikes shown only while Supabase is not configured, so the design can be previewed.
const SEED: [string, string, number, string, number, number, number, string, string, number, number, Papers][] = [
  ['Honda', 'Click 125i', 2021, 'scooter', 125, 18500, 26000000, 'vtc', 'ສົມພອນ', 2, 24, 'full'],
  ['Honda', 'Wave 110i', 2019, 'manual', 110, 32000, 14500000, 'svk', 'ບຸນມີ', 5, 11, 'use'],
  ['Yamaha', 'NMAX 155', 2022, 'scooter', 155, 9800, 48000000, 'vtc', 'ແສງເດືອນ', 1, 37, 'full'],
  ['Honda', 'Scoopy i', 2020, 'scooter', 110, 21000, 19800000, 'lpb', 'ຄຳແພງ', 3, 9, 'full'],
  ['Honda', 'PCX 160', 2023, 'scooter', 160, 6500, 62000000, 'vtc', 'ວິໄລພອນ', 0, 5, 'full'],
  ['Yamaha', 'Exciter 155', 2021, 'manual', 155, 15000, 39000000, 'cps', 'ທອງສະຫວັນ', 4, 16, 'use'],
  ['Kawasaki', 'Ninja 400', 2020, 'big', 399, 12000, 6800, 'vtc', 'ອານຸສອນ', 6, 42, 'full'],
  ['Honda', 'Dream 110', 2018, 'manual', 100, 40000, 11000000, 'km', 'ບົວລາ', 8, 7, 'raw'],
  ['Suzuki', 'Smash 115', 2017, 'manual', 115, 45000, 8500000, 'odx', 'ສີສຸພັນ', 9, 3, 'raw'],
  ['Honda', 'ADV 160', 2023, 'scooter', 160, 4200, 70000000, 'vtp', 'ພູວົງ', 1, 19, 'full'],
  ['Yamaha', 'Grand Filano', 2022, 'scooter', 125, 11000, 52000, 'xyb', 'ມະນີວັນ', 2, 8, 'use'],
  ['Honda', 'CBR150R', 2021, 'sport', 150, 14000, 52000000, 'vtc', 'ຈັນທະວີ', 7, 21, 'full'],
];

const now = Date.now();

export const DEMO_LISTINGS: Listing[] = SEED.map((s, i) => ({
  id: `demo-${i + 1}`,
  seller_name: s[8],
  seller_provider: i % 2 ? 'facebook' : 'google',
  brand: s[0],
  model: s[1],
  year: s[2],
  type: s[3],
  cc: s[4],
  km: s[5],
  price: s[6],
  currency: s[1] === 'Ninja 400' ? 'USD' : s[1] === 'Grand Filano' ? 'THB' : 'LAK',
  province: s[7],
  district: null,
  color: null,
  papers: s[11],
  description: null,
  photos: [],
  phone_last2: String(10 + i * 7).slice(-2),
  reveals: s[10],
  is_live: true,
  created_at: new Date(now - s[9] * 86400000 - i * 3600000).toISOString(),
}));
