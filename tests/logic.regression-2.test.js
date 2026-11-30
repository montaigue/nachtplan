// Regression: ISSUE-005, ISSUE-006, ISSUE-007 — back link, "0 min ago" copy, over-budget clubs ranked first
// Found by /qa on 2026-11-30
// Report: .gstack/qa-reports/run-20261130T141037Z/qa-report-montaigue.github.io-2026-11-30.md
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLUBS } from '../js/data.js';
import { recommend, scoreClub, minutesAgoLabel, backLinkFor } from '../js/logic.js';

test('ISSUE-006: a report from this minute reads "just now", older ones in minutes', () => {
  assert.equal(minutesAgoLabel(0), 'just now');
  assert.equal(minutesAgoLabel(1), '1 min ago');
  assert.equal(minutesAgoLabel(45), '45 min ago');
});

test('ISSUE-007: with a Low budget the top For you pick is in budget', () => {
  const prefs = { ageRange: [23, 27], genres: ['Techno', 'House'], scene: 'queer-friendly', budget: 'low', strictDoorOk: true };
  const top = recommend(prefs, CLUBS)[0];
  assert.ok(top.prices.entry <= 12, `${top.name} costs €${top.prices.entry}`);
});

test('ISSUE-007: a little over budget scores higher than far over budget', () => {
  const prefs = { ageRange: [23, 27], genres: ['Techno'], scene: 'any', budget: 'low', strictDoorOk: true };
  const club = { genres: ['Techno'], crowdAge: [22, 30], scene: 'mixed', door: 3, prices: { entry: 12 } };
  const inBudget = scoreClub(prefs, club);
  const slightlyOver = scoreClub(prefs, { ...club, prices: { entry: 14 } });
  const farOver = scoreClub(prefs, { ...club, prices: { entry: 25 } });
  assert.ok(inBudget > slightlyOver && slightlyOver > farOver, `${inBudget} > ${slightlyOver} > ${farOver}`);
});

test('ISSUE-005: club back link returns to the tab you came from, Tonight by default', () => {
  assert.deepEqual(backLinkFor('foryou'), { href: '#foryou', label: 'For you' });
  assert.deepEqual(backLinkFor('map'), { href: '#map', label: 'Map' });
  assert.deepEqual(backLinkFor('favs'), { href: '#favs', label: 'Favourites' });
  assert.deepEqual(backLinkFor(undefined), { href: '#tonight', label: 'Tonight' });
  assert.deepEqual(backLinkFor('profile'), { href: '#tonight', label: 'Tonight' });
});
