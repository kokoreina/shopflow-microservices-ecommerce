import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicPath } from '../src/services/access.js';
test('catalog read only', () => {
  assert.ok(publicPath('GET', '/api/products/1'));
  assert.ok(!publicPath('PATCH', '/api/products/1/stock'));
});
