import { test } from 'node:test';
import assert from 'node:assert/strict';
import { available } from '../src/utils/validation';
test('reject stale prices', () =>
  assert.ok(
    !available(
      { id: 1, quantity: 2, unitPrice: 300 },
      { stock: 3, unitPrice: 350 },
    ),
  ));

test('order quantity must be positive and cannot exceed stock', () => {
  const product = { stock: 3, unitPrice: 300 };
  const item = { id: 1, unitPrice: 300 };
  assert.equal(available({ ...item, quantity: 0 }, product), false);
  assert.equal(available({ ...item, quantity: 1 }, product), true);
  assert.equal(available({ ...item, quantity: 3 }, product), true);
  assert.equal(available({ ...item, quantity: 4 }, product), false);
});
