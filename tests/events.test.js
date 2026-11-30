// Real line-ups from club websites: data shape, dates and Spotify links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLUBS, LINEUPS_CHECKED } from '../js/data.js';
import { berlinToday, upcomingEvents, nextEvent, dayLabel, actsOf, b2bParts, spotifySearchUrl } from '../js/logic.js';

test('every event has a date, a title, a line-up and the club page it was read from', () => {
  for (const c of CLUBS) {
    assert.ok(Array.isArray(c.events), `${c.id} events`);
    for (const e of c.events) {
      const where = `${c.id} ${e.date} ${e.title}`;
      assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/, where);
      assert.ok(e.date >= LINEUPS_CHECKED, `${where} is before the check date`);
      assert.ok(e.title, where);
      assert.ok(e.start === null || /^\d{2}:\d{2}$/.test(e.start), `${where} start`);
      assert.ok(Array.isArray(e.floors) ? e.floors.every(f => f.name && Array.isArray(f.lineup)) : Array.isArray(e.lineup), `${where} line-up`);
      assert.match(e.source, /^https:\/\//, `${where} source`);
      assert.ok(!/ra\.co/.test(e.source), `${where}: never copy from Resident Advisor`);
    }
  }
});

test('berlinToday uses Berlin time and counts the small hours as the night before', () => {
  assert.equal(berlinToday(new Date('2026-12-04T21:00:00Z')), '2026-12-04'); // Fri 22:00 Berlin
  assert.equal(berlinToday(new Date('2026-12-05T01:30:00Z')), '2026-12-04'); // Sat 02:30 Berlin, still Friday night
  assert.equal(berlinToday(new Date('2026-12-05T06:00:00Z')), '2026-12-05'); // Sat 07:00 Berlin
});

test('upcomingEvents drops past nights and sorts by date then start time', () => {
  const club = { events: [
    { date: '2026-12-05', start: '23:00', title: 'b' },
    { date: '2026-11-30', start: '20:00', title: 'past' },
    { date: '2026-12-05', start: null, title: 'c' },
    { date: '2026-12-04', start: '23:59', title: 'a' }] };
  assert.deepEqual(upcomingEvents(club, '2026-12-01').map(e => e.title), ['a', 'b', 'c']);
  assert.equal(nextEvent(club, '2026-12-01').title, 'a');
  assert.equal(nextEvent(club, '2026-12-06'), null);
  assert.equal(nextEvent({ events: [] }, '2026-12-01'), null);
});

test('dayLabel says Tonight, Tomorrow, then weekday and date', () => {
  assert.equal(dayLabel('2026-12-02', '2026-12-02'), 'Tonight');
  assert.equal(dayLabel('2026-12-03', '2026-12-02'), 'Tomorrow');
  assert.equal(dayLabel('2026-12-04', '2026-12-02'), 'Fri 4 Dec');
  assert.equal(dayLabel('2027-01-01', '2026-12-31'), 'Tomorrow');
});

test('actsOf flattens floors', () => {
  assert.deepEqual(actsOf({ floors: [{ name: 'A', lineup: ['x'] }, { name: 'B', lineup: ['y', 'z'] }] }), ['x', 'y', 'z']);
  assert.deepEqual(actsOf({ lineup: ['x'] }), ['x']);
});

test('Spotify links search each artist in a b2b, without "(live)", and skip placeholders', () => {
  assert.deepEqual(b2bParts('Lakuti b2b Tama Sumo'), ['Lakuti', 'Tama Sumo']);
  assert.deepEqual(b2bParts('Derrick Carter'), ['Derrick Carter']);
  assert.equal(spotifySearchUrl('Kalypso Bang (live)'), 'https://open.spotify.com/search/Kalypso%20Bang');
  assert.equal(spotifySearchUrl('Ogazón'), 'https://open.spotify.com/search/Ogaz%C3%B3n');
  assert.equal(spotifySearchUrl('XDB (all night long)'), 'https://open.spotify.com/search/XDB');
  for (const p of ['Special Guest (live)', 'Surprise Resident', 'Guest DJs', 'COMMUNITY DJS', '', null]) assert.equal(spotifySearchUrl(p), null, String(p));
});
