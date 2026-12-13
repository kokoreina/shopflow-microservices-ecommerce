import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bearer } from '../src/utils/token.js';
test('reject empty token', () => assert.ok(!bearer('Bearer ')));
