import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../src/services/orderService';
test('empty cart cannot be charged', async () =>
  assert.equal(await validate({ items: [], total: 0, coupon: null }), false));
