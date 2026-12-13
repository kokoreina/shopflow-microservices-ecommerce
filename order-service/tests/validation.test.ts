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
