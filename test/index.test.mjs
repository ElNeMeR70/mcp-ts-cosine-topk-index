import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-cosine-topk-index', async () => {
  assert.ok(mod.cosineSim([1, 0], [1, 0]) > 0.999);
});
