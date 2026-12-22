import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NO_MODEL, NO_PRICE, NO_YEAR } from './bike.ts';
import { LANDINGS, findLanding, landingsWithBikes } from './landing.ts';
import { bikeJsonLd, bikePageDescription, bikePageTitle, safeJson } from './seo.ts';

const full = {
  id: 'x', brand: 'Honda', model: 'PCX 160', year: 2023, type: 'scooter', cc: 160, km: 6500, color: null,
  description: null, price: 62000000, currency: 'LAK' as const, province: 'vtc', photos: ['https://e.x/a.jpg'],
};
const empty = { ...full, brand: '', model: NO_MODEL, year: NO_YEAR, cc: 0, km: 0, price: NO_PRICE, province: '', photos: [] };

test('a full listing gives a full title and a priced offer', () => {
  assert.equal(bikePageTitle(full), 'Honda PCX 160 2023 ມືສອງ ນະຄອນຫຼວງວຽງຈັນ');
  const d = bikeJsonLd(full);
  assert.deepEqual(d['@type'], ['Product', 'Motorcycle']);
  assert.equal((d.offers as { price: number }).price, 62000000);
});

test('an empty listing never leaks placeholders', () => {
  assert.equal(bikePageTitle(empty), 'ລົດຈັກ ມືສອງ');
  const d = bikeJsonLd(empty);
  assert.equal(d['@type'], 'Motorcycle');
  for (const k of ['offers', 'model', 'vehicleModelDate', 'brand', 'image', 'mileageFromOdometer', 'vehicleEngine']) assert.ok(!(k in d), k);
  assert.ok(!bikePageDescription(empty).includes('1970'));
});

test('seller text cannot close the script tag', () => {
  assert.ok(!safeJson(bikeJsonLd({ ...full, description: '</script><script>alert(1)</script>' })).includes('</script'));
});

test('every landing page has its own address, and only those with bikes are listed', () => {
  assert.equal(new Set(LANDINGS.map((l) => l.slug)).size, LANDINGS.length);
  assert.ok(LANDINGS.every((l) => /^[a-z0-9-]+$/.test(l.slug)));
  assert.equal(findLanding('vientiane-capital')?.value, 'vtc');
  assert.deepEqual(landingsWithBikes([full, empty]).map((x) => [x.landing.slug, x.count]), [['honda', 1], ['vientiane-capital', 1], ['scooter', 2]]);
});
