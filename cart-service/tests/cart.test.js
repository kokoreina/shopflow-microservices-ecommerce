import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../src/services/cartService.js';
test('quantity counts toward coupon', () =>
  assert.equal(summarize([{ unitPrice: 8000, quantity: 2 }]).total, 15200));

test('empty cart has no charges or coupon', () => {
  assert.deepEqual(summarize([]), {
    items: [],
    subtotal: 0,
    savings: 0,
    total: 0,
    coupon: null,
  });
});

test('AUTO5 starts at exactly 150 dollars', () => {
  const below = summarize([{ unitPrice: 14999, quantity: 1 }]);
  assert.equal(below.coupon, null);
  assert.equal(below.total, 14999);

  const threshold = summarize([{ unitPrice: 7500, quantity: 2 }]);
  assert.equal(threshold.coupon, 'AUTO5');
  assert.equal(threshold.savings, 750);
  assert.equal(threshold.total, 14250);
});
