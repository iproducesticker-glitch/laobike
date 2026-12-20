import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSearchText, matchesTokens, searchTokens } from './search.ts';

const pcx = buildSearchText({ brand: 'Honda', model: 'PCX 160', year: 2023, cc: 160, type: 'scooter', province: 'vtc' });
const wave = buildSearchText({ brand: 'Honda', model: 'Wave 110i', year: 2019, cc: 110, type: 'manual', province: 'svk' });

test('each word alone finds the bike', () => {
  for (const q of ['honda', 'pcx', '160', 'HONDA PCX 160', 'pcx160', 'honda pcx', '160cc', 'ວຽງຈັນ']) {
    assert.ok(matchesTokens(pcx, searchTokens(q)), q);
  }
});

test('all words must match', () => {
  assert.ok(!matchesTokens(wave, searchTokens('honda pcx')));
  assert.ok(matchesTokens(wave, searchTokens('honda')));
});

test('tokens are cleaned', () => {
  assert.deepEqual(searchTokens('  Honda,  PCX-160 % '), ['honda', 'pcx', '160']);
});
