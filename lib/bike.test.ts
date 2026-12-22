import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NO_MODEL, NO_PRICE, NO_YEAR, bikeName, bikeTitle, ccText, joinKnown, kmText, priceText } from './bike.ts';
import { yearOptions } from './constants.ts';
import { buildSearchText, matchesTokens, searchTokens } from './search.ts';

test('titles leave out a missing model or year', () => {
  assert.equal(bikeTitle({ brand: 'Honda', model: 'PCX 160', year: 2023 }), 'Honda PCX 160 2023');
  assert.equal(bikeTitle({ brand: 'Honda', model: NO_MODEL, year: 2023 }), 'Honda 2023');
  assert.equal(bikeTitle({ brand: 'Honda', model: 'PCX 160', year: NO_YEAR }), 'Honda PCX 160');
  assert.equal(bikeTitle({ brand: 'Honda', model: NO_MODEL, year: NO_YEAR }), 'Honda');
  assert.equal(bikeName({ brand: 'Honda', model: NO_MODEL }), 'Honda');
});

test('a bike with nothing filled in still has a name, and no made-up numbers', () => {
  assert.equal(bikeTitle({ brand: '', model: NO_MODEL, year: NO_YEAR }), 'ລົດຈັກ');
  assert.equal(bikeTitle({ brand: '', model: NO_MODEL, year: 2020 }, 'en'), 'Motorbike 2020');
  assert.equal(priceText({ price: NO_PRICE, currency: 'LAK' }), '');
  assert.equal(priceText({ price: 25000000, currency: 'LAK' }), '25,000,000 ₭');
  assert.equal(joinKnown([ccText(0), kmText(0, 'km')]), '');
  assert.equal(joinKnown([ccText(125), kmText(0, 'km')]), '125 cc');
});

test('the form never offers the "no year" placeholder', () => {
  assert.ok(!yearOptions().includes(String(NO_YEAR)));
});

test('a bike without model and year is found by brand, not by the placeholders', () => {
  const text = buildSearchText({ brand: 'Honda', model: NO_MODEL, year: NO_YEAR, cc: 0, type: 'scooter', province: 'vtc' });
  assert.ok(matchesTokens(text, searchTokens('honda')));
  assert.ok(!matchesTokens(text, searchTokens('1970')));
});
