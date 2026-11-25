import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLUBS, PROMOTERS, GENRES } from '../js/data.js';
import { doorSummary, scoreClub, recommend, distanceKm } from '../js/logic.js';

const SCENES = ['queer-led', 'queer-friendly', 'mixed'];

test('doorSummary with no reports returns nulls, never 0%', () => {
  assert.deepEqual(doorSummary([]), { count: 0, inRate: null, avgQueue: null, latestMinutesAgo: null });
});

test('doorSummary averages reports and finds the latest', () => {
  const r = doorSummary([
    { outcome: 'in', queueMin: 30, minutesAgo: 10 },
    { outcome: 'out', queueMin: 50, minutesAgo: 40 }
  ]);
  assert.deepEqual(r, { count: 2, inRate: 0.5, avgQueue: 40, latestMinutesAgo: 10 });
});

test('recommend with no preferences still returns every club, sorted by score', () => {
  const prefs = { ageRange: [18, 99], genres: [], scene: 'any', budget: 'high', strictDoorOk: true };
  const out = recommend(prefs, CLUBS);
  assert.equal(out.length, CLUBS.length);
  for (let i = 1; i < out.length; i++) assert.ok(out[i - 1].score >= out[i].score);
  for (const c of out) assert.ok(c.score >= 0 && c.score <= 100);
});

test('a queer-led techno club ranks above a mixed house club for a queer techno fan', () => {
  const base = { district: 'X', lat: 52.5, lng: 13.4, dressCode: '', door: 3, crowdAge: [24, 32],
    prices: { entry: 20, beer: 5, longdrink: 10, table: null }, tonight: {}, reports: [] };
  const queerTechno = { ...base, id: 'a', name: 'A', scene: 'queer-led', genres: ['Techno'] };
  const mixedHouse = { ...base, id: 'b', name: 'B', scene: 'mixed', genres: ['House'] };
  const prefs = { ageRange: [25, 30], genres: ['Techno'], scene: 'queer-led', budget: 'mid', strictDoorOk: true };
  assert.ok(scoreClub(prefs, queerTechno) > scoreClub(prefs, mixedHouse));
  assert.equal(recommend(prefs, [mixedHouse, queerTechno])[0].id, 'a');
});

test('distanceKm is 0 for the same point and about 4 km from Hauptbahnhof to Berghain', () => {
  assert.equal(distanceKm(52.52, 13.405, 52.52, 13.405), 0);
  const d = distanceKm(52.5251, 13.3694, 52.5111, 13.4430);
  assert.ok(d > 3 && d < 6, `got ${d}`);
});

test('every sample club has valid scene, crowd age span of 7-10 years and door 1-5', () => {
  assert.ok(CLUBS.length >= 18);
  const ids = new Set(PROMOTERS.map(p => p.id));
  for (const c of CLUBS) {
    assert.ok(SCENES.includes(c.scene), `${c.id} scene`);
    const span = c.crowdAge[1] - c.crowdAge[0];
    assert.ok(span >= 7 && span <= 10, `${c.id} age span ${span}`);
    assert.ok(Number.isInteger(c.door) && c.door >= 1 && c.door <= 5, `${c.id} door`);
    assert.ok(c.genres.every(g => GENRES.includes(g)), `${c.id} genres`);
    assert.ok(ids.has(c.tonight.promoterId), `${c.id} promoter`);
  }
});

import { matchReasons, mergeReports } from '../js/logic.js';

test('matchReasons names the shared genre, the scene and the age fit', () => {
  const club = { genres: ['Techno', 'House'], scene: 'queer-led', crowdAge: [24, 32], prices: { entry: 15 }, door: 2 };
  const prefs = { ageRange: [25, 30], genres: ['Techno'], scene: 'queer-led', budget: 'mid', strictDoorOk: true };
  assert.deepEqual(matchReasons(prefs, club), ['Techno', 'Queer-led', 'Your age group', 'In budget']);
});

test('mergeReports turns your own timestamped reports into minutes ago and puts them first', () => {
  const now = Date.UTC(2026, 10, 28, 23, 0);
  const mine = [{ outcome: 'in', queueMin: 20, ts: now - 5 * 60000 }];
  const merged = mergeReports([{ outcome: 'out', queueMin: 40, minutesAgo: 30 }], mine, now);
  assert.deepEqual(merged, [
    { outcome: 'in', queueMin: 20, minutesAgo: 5, mine: true },
    { outcome: 'out', queueMin: 40, minutesAgo: 30 }
  ]);
});

test('mergeReports ignores your reports older than 6 hours', () => {
  const now = Date.UTC(2026, 10, 28, 23, 0);
  const merged = mergeReports([], [{ outcome: 'in', queueMin: 5, ts: now - 7 * 3600000 }], now);
  assert.equal(merged.length, 0);
});
