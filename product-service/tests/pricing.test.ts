import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceLabel } from '../src/services/productService';
test('USD uses cents', () => assert.equal(priceLabel(103), '$1.03'));
