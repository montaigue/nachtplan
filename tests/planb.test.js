// "Didn't get in?" alternatives.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planB, walkMinutes } from '../js/logic.js';

const TODAY = '2026-12-04';
const club = (id, door, lat, lng, genres = ['Techno'], dates = [TODAY]) => ({
  id, name: id, door, lat, lng, genres, crowdAge: [21, 35], scene: 'mixed',
  prices: { entry: 15 }, events: dates.map(date => ({ date, title: 'Party', start: '23:00', lineup: ['A'] }))
});
const matrix = club('matrix', 4, 52.5050, 13.4460);
const prefs = { genres: ['House'], ageRange: [21, 30], scene: 'any', budget: 'mid', strictDoorOk: false };

test('closest is the nearest open club with an easier door', () => {
  const clubs = [matrix,
    club('nearStrict', 5, 52.5052, 13.4462),           // nearer but stricter door
    club('near', 2, 52.5060, 13.4470),
    club('far', 1, 52.5300, 13.4000),
    club('closed', 1, 52.5051, 13.4461, ['Techno'], ['2026-12-05'])];
  const r = planB(matrix, clubs, prefs, TODAY);
  assert.equal(r.closest.club.id, 'near');
  assert.equal(r.easierDoor, true);
});

test('best is the highest match nearby and never the same club as closest', () => {
  const clubs = [matrix,
    club('near', 2, 52.5060, 13.4470, ['Techno']),
    club('houseFit', 3, 52.5100, 13.4300, ['House']),
    club('tooFar', 1, 52.6000, 13.2000, ['House'])];
  const r = planB(matrix, clubs, prefs, TODAY);
  assert.equal(r.closest.club.id, 'near');
  assert.equal(r.best.club.id, 'houseFit');
  assert.equal(r.best.event.date, TODAY);
});

test('no easier door open: falls back to the same door level and says so', () => {
  const easy = club('easy', 1, 52.5, 13.4);
  const r = planB(easy, [easy, club('alsoEasy', 1, 52.51, 13.41), club('strict', 4, 52.5, 13.4)], prefs, TODAY);
  assert.equal(r.closest.club.id, 'alsoEasy');
  assert.equal(r.easierDoor, false);
  assert.equal(r.best, null);
});

test('nothing open tonight gives nulls', () => {
  const r = planB(matrix, [matrix, club('x', 1, 52.5, 13.4, ['Techno'], [])], prefs, TODAY);
  assert.deepEqual(r, { closest: null, best: null, easierDoor: false });
});

test('walking minutes add ~30% for streets', () => {
  assert.equal(walkMinutes(1), 16);
  assert.equal(walkMinutes(0), 1);
});
