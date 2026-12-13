import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../src/services/cartService.js';
test('quantity counts toward coupon', () =>
  assert.equal(summarize([{ unitPrice: 8000, quantity: 2 }]).total, 15200));
