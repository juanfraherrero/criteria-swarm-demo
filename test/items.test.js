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

test('counts active items only', async () => {
  const r = await call('GET', '/api/items/count');
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { data: { count: 4 } });
});

test('unknown item is a 404 error', async () => {
  const r = await call('GET', '/api/items/nope');
  assert.equal(r.status, 404);
  assert.equal(r.body.error.code, 'not_found');
});

test('deletes an item', async () => {
  const r = await call('DELETE', '/api/items/it_1');
  assert.equal(r.status, 204);
  assert.equal(r.body, null);
});

test('deleting an unknown item is a 404 error', async () => {
  const r = await call('DELETE', '/api/items/nope');
  assert.equal(r.status, 404);
  assert.equal(r.body.error.code, 'not_found');
});

test('low-stock defaults to threshold 1, sorted ascending, active only', async () => {
  const r = await call('GET', '/api/items/low-stock');
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.data.map((i) => i.id), ['it_3', 'it_2']);
});

test('low-stock honors the threshold param', async () => {
  const r = await call('GET', '/api/items/low-stock?threshold=4');
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.data.map((i) => i.id), ['it_3', 'it_2', 'it_1']);
});

test('low-stock rejects a non-numeric threshold', async () => {
  const r = await call('GET', '/api/items/low-stock?threshold=abc');
  assert.equal(r.status, 400);
  assert.equal(r.body.error.code, 'bad_request');
});

test('updates item quantity', async () => {
  const r = await call('PATCH', '/api/items/it_1', { quantity: 0 });
  assert.equal(r.status, 200);
  assert.equal(r.body.data.quantity, 0);
});

test('rejects invalid quantities', async () => {
  for (const quantity of [-1, 1.5, '3', null]) {
    const r = await call('PATCH', '/api/items/it_1', { quantity });
    assert.equal(r.status, 400);
    assert.equal(r.body.error.code, 'invalid_quantity');
  }
  const r = await call('PATCH', '/api/items/it_1', {});
  assert.equal(r.status, 400);
  assert.equal(r.body.error.code, 'invalid_quantity');
});

test('patching an unknown item is a 404 error', async () => {
  const r = await call('PATCH', '/api/items/nope', { quantity: 2 });
  assert.equal(r.status, 404);
  assert.equal(r.body.error.code, 'not_found');
});

test('creates an item', async () => {
  const r = await call('POST', '/api/items', { name: 'Salt', category: 'spices', quantity: 1 });
  assert.equal(r.status, 201);
  assert.equal(r.body.data.name, 'Salt');
});

for (const [label, payload] of [
  ['missing name', { quantity: 1 }],
  ['empty name', { name: '', quantity: 1 }],
  ['blank name', { name: '   ', quantity: 1 }],
  ['non-string name', { name: 5, quantity: 1 }],
  ['missing quantity', { name: 'Salt' }],
  ['negative quantity', { name: 'Salt', quantity: -1 }],
  ['non-integer quantity', { name: 'Salt', quantity: 1.5 }],
  ['string quantity', { name: 'Salt', quantity: '2' }],
]) {
  test(`rejects item with ${label}`, async () => {
    const r = await call('POST', '/api/items', payload);
    assert.equal(r.status, 400);
    assert.equal(r.body.error.code, 'invalid_item');
  });
}

test('accepts quantity 0', async () => {
  const r = await call('POST', '/api/items', { name: 'Salt', quantity: 0 });
  assert.equal(r.status, 201);
});
