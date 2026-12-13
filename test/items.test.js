import { test } from 'node:test';
import assert from 'node:assert/strict';
import { call } from './helpers.js';

test('lists active items only', async () => {
  const r = await call('GET', '/api/items');
  assert.equal(r.status, 200);
  assert.equal(r.body.data.length, 4);
});

test('filters items by category', async () => {
  const r = await call('GET', '/api/items?category=grains');
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.data.map((i) => i.id), ['it_1', 'it_3']);
});

test('unknown category returns an empty list', async () => {
  const r = await call('GET', '/api/items?category=nope');
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.data, []);
});

test('unknown item is a 404 error', async () => {
  const r = await call('GET', '/api/items/nope');
  assert.equal(r.status, 404);
  assert.equal(r.body.error.code, 'not_found');
});

test('creates an item', async () => {
  const r = await call('POST', '/api/items', { name: 'Salt', category: 'spices', quantity: 1 });
  assert.equal(r.status, 201);
  assert.equal(r.body.data.name, 'Salt');
});
