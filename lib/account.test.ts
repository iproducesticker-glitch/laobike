import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanEmail, cleanProfile, passwordProblem } from './account.ts';

test('emails are tidied and checked', () => {
  assert.equal(cleanEmail('  Som@Gmail.com '), 'som@gmail.com');
  for (const bad of ['', 'som', 'som@gmail', 'a b@gmail.com', 'som@gmail.com.']) assert.equal(cleanEmail(bad), null, bad);
});

test('passwords: length and both entries equal', () => {
  assert.equal(passwordProblem('1234567', '1234567'), 'short');
  assert.equal(passwordProblem('12345678', '12345679'), 'mismatch');
  assert.equal(passwordProblem('ລ'.repeat(25), 'ລ'.repeat(25)), 'long');
  assert.equal(passwordProblem('12345678', '12345678'), null);
});

test('profile names the wrong field', () => {
  const ok = { name: ' ສົມ  ໃຈ ', email: 'a@b.la', phone: '020 5555 1234' };
  assert.deepEqual(cleanProfile(ok), { name: 'ສົມ ໃຈ', email: 'a@b.la', phone: '2055551234' });
  assert.deepEqual(cleanProfile({ ...ok, name: ' ' }), { bad: 'name' });
  assert.deepEqual(cleanProfile({ ...ok, email: 'a' }), { bad: 'email' });
  assert.deepEqual(cleanProfile({ ...ok, phone: '123' }), { bad: 'phone' });
});
