import { test } from 'node:test';
import assert from 'node:assert/strict';
import { discount } from '../src/utils/discount.js';
test('threshold', () => {
  assert.equal(discount(14999), 0);
  assert.equal(discount(15000), 750);
});
