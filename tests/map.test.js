import { test } from 'node:test';
import assert from 'node:assert/strict';
import { locationErrorMessage } from '../js/logic.js';

// Minimal fakes for Leaflet and the browser's geolocation so map.js can run in Node.
function fakeEnv() {
  const geo = { active: new Set(), next: 1, errorCb: null,
    watchPosition(ok, err) { const id = this.next++; this.active.add(id); this.errorCb = err; return id; },
    clearWatch(id) { this.active.delete(id); } };
  let removed = 0;
  const layer = () => ({ addTo() { return this; }, bindPopup() { return this; }, openPopup() {}, setLatLng() {} });
  globalThis.L = {
    map: () => ({ setView() { return this; }, invalidateSize() {}, remove() { removed++; } }),
    tileLayer: layer, circleMarker: layer, marker: layer, divIcon: () => ({})
  };
  Object.defineProperty(globalThis, 'navigator', { value: { geolocation: geo }, configurable: true });
  return { geo, removed: () => removed };
}

test('tapping "Show where I am" twice keeps only one location watch', async () => {
  const env = fakeEnv();
  const { renderMap, stopMap } = await import('../js/map.js');
  const button = {};
  renderMap({}, [], { locateButton: button, note: {} });
  button.onclick(); button.onclick();
  assert.equal(env.geo.active.size, 1);
  stopMap();
});

test('stopMap stops location tracking and removes the map', async () => {
  const env = fakeEnv();
  const { renderMap, stopMap } = await import('../js/map.js');
  const button = {};
  renderMap({}, [], { locateButton: button, note: {} });
  button.onclick();
  stopMap();
  assert.equal(env.geo.active.size, 0);
  assert.equal(env.removed(), 1);
});

test('location errors: only a real denial asks for permission', () => {
  assert.match(locationErrorMessage(1, false), /Allow location access/);
  assert.match(locationErrorMessage(3, false), /Couldn't find you right now/);
  assert.equal(locationErrorMessage(3, true), null, 'a timeout after a good fix keeps the current note');
});
