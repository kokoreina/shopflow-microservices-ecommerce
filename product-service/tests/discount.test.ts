import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiscountedPrice } from '../src/utils/pricing';
test('round once', () => assert.equal(calculateDiscountedPrice(999, 10), 899));
