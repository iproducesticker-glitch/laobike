import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NO_MODEL, NO_YEAR, bikeName, bikeTitle } from './bike.ts';
import { yearOptions } from './constants.ts';
import { buildSearchText, matchesTokens, searchTokens } from './search.ts';

test('titles leave out a missing model or year', () => {
  assert.equal(bikeTitle({ brand: 'Honda', model: 'PCX 160', year: 2023 }), 'Honda PCX 160 2023');
  assert.equal(bikeTitle({ brand: 'Honda', model: NO_MODEL, year: 2023 }), 'Honda 2023');
  assert.equal(bikeTitle({ brand: 'Honda', model: 'PCX 160', year: NO_YEAR }), 'Honda PCX 160');
  assert.equal(bikeTitle({ brand: 'Honda', model: NO_MODEL, year: NO_YEAR }), 'Honda');
  assert.equal(bikeName({ brand: 'Honda', model: NO_MODEL }), 'Honda');
});

test('the form never offers the "no year" placeholder', () => {
  assert.ok(!yearOptions().includes(String(NO_YEAR)));
});

test('a bike without model and year is found by brand, not by the placeholders', () => {
  const text = buildSearchText({ brand: 'Honda', model: NO_MODEL, year: NO_YEAR, cc: 0, type: 'scooter', province: 'vtc' });
  assert.ok(matchesTokens(text, searchTokens('honda')));
  assert.ok(!matchesTokens(text, searchTokens('1970')));
});
