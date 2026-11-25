import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../js/store.js';

const throwing = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };

test('store falls back to memory when storage throws (private mode)', () => {
  const s = createStore(throwing);
  s.set('a', 1);
  assert.equal(s.get('a'), 1);
});

test('store returns the fallback for missing keys', () => {
  assert.equal(createStore(undefined).get('missing', 'x'), 'x');
});

test('store round-trips JSON through a working storage', () => {
  const map = new Map();
  const storage = { getItem: k => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, v) };
  createStore(storage).set('favs', { clubs: ['tresor'] });
  assert.deepEqual(createStore(storage).get('favs'), { clubs: ['tresor'] });
});
