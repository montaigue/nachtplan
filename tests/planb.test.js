// "Didn't get in?" alternatives: same night, club nights only, easier door, matched by vibe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLUBS } from '../js/data.js';
import { planB, nextClubNight, genreOverlap, walkMinutes, EVENT_KINDS } from '../js/logic.js';

const NIGHT = '2026-12-04';
let n = 0;
const club = (id, door, km, genres, events = [{}]) => ({
  id, name: id, door, lat: 52.5 + km / 111.2, lng: 13.4, genres, crowdAge: [21, 35], scene: 'mixed',
  prices: { entry: 15 }, events: events.map(e => ({ date: NIGHT, title: `E${n++}`, kind: 'club', start: '23:00', lineup: ['A'], ...e }))
});
const rejected = club('techno', 4, 0, ['Techno', 'House'], [{ start: '23:00' }]);
const night = rejected.events[0];
const prefs = { genres: ['Pop'], ageRange: [21, 30], scene: 'any', budget: 'mid', strictDoorOk: false };

test('only club nights are suggested: karaoke, concerts, quizzes and films never are', () => {
  const clubs = [rejected,
    club('karaoke', 1, 0.05, ['Pop'], [{ kind: 'karaoke' }]),
    club('film', 1, 0.1, ['Techno'], [{ kind: 'stage' }]),
    club('gig', 1, 0.2, ['Techno'], [{ kind: 'concert' }]),
    club('party', 2, 1.5, ['Pop'])];
  const r = planB(rejected, night, clubs, prefs);
  assert.equal(r.closest.club.id, 'party');
  assert.equal(r.best, null);
});

test('only the same night and only easier doors', () => {
  const clubs = [rejected,
    club('stricter', 5, 0.1, ['Techno']),
    club('sameDoor', 4, 0.2, ['Techno']),
    club('otherNight', 1, 0.3, ['Techno'], [{ date: '2026-12-05' }]),
    club('ok', 3, 2, ['Techno'])];
  const r = planB(rejected, night, clubs, prefs);
  assert.equal(r.closest.club.id, 'ok');
  assert.equal(r.easierDoor, true);
});

test('best match follows the vibe of the club you were turned away from, not your pop answers', () => {
  const clubs = [rejected,
    club('nearPop', 1, 0.3, ['Pop']),
    club('house', 2, 2.5, ['House', 'Disco']),
    club('techno', 3, 3, ['Techno', 'House'])].map((c, i) => i === 3 ? { ...c, id: 'technoTwin' } : c);
  const r = planB(rejected, night, clubs, prefs);
  assert.equal(r.closest.club.id, 'nearPop');
  assert.equal(r.best.club.id, 'technoTwin');
  assert.deepEqual(r.best.sharedGenres, ['Techno', 'House']);
});

test('looks only at the 10 nearest clubs with a club night', () => {
  const near = Array.from({ length: 10 }, (_, i) => club(`near${i}`, 1, 0.2 + i * 0.1, ['Pop']));
  const r = planB(rejected, night, [rejected, ...near, club('farTwin', 1, 9, ['Techno', 'House'])], prefs);
  assert.equal(r.best, null);
});

test('when the closest club night is also the best match, best is that same pick', () => {
  const clubs = [rejected, club('twin', 2, 0.3, ['Techno', 'House']), club('pop', 1, 1, ['Pop'])];
  const r = planB(rejected, night, clubs, prefs);
  assert.equal(r.closest.club.id, 'twin');
  assert.equal(r.best.club.id, 'twin');
});

test('an afternoon party that has wound down loses to one starting around now', () => {
  const clubs = [rejected,
    club('day', 2, 1, ['Techno'], [{ start: '15:00' }]),
    club('late', 2, 1.2, ['Techno'], [{ start: '23:59' }]),
    club('nearest', 2, 0.1, ['Pop'])];
  assert.equal(planB(rejected, night, clubs, prefs).best.club.id, 'late');
});

test('nothing suitable that night gives nulls', () => {
  const r = planB(rejected, night, [rejected, club('gig', 1, 1, ['Techno'], [{ kind: 'concert' }])], prefs);
  assert.equal(r.closest, null);
  assert.equal(r.best, null);
});

test('next club night skips concerts and other kinds', () => {
  const c = club('mix', 2, 0, ['Techno'], [{ date: '2026-12-02', kind: 'concert' }, { date: '2026-12-03', kind: 'quiz' }, { date: '2026-12-05' }]);
  assert.equal(nextClubNight(c, '2026-12-01').date, '2026-12-05');
  assert.equal(nextClubNight(club('none', 2, 0, [], [{ kind: 'karaoke' }]), '2026-12-01'), null);
});

test('genre overlap is shared genres over all genres', () => {
  assert.equal(genreOverlap({ genres: ['Techno', 'House'] }, { genres: ['House', 'Disco'] }), 1 / 3);
  assert.equal(genreOverlap({ genres: ['Techno'] }, { genres: ['Pop'] }), 0);
});

test('every real event has a known kind', () => {
  for (const c of CLUBS) for (const e of c.events) assert.ok(EVENT_KINDS.includes(e.kind), `${c.id} ${e.date} ${e.title}: ${e.kind}`);
});

test('walking minutes add ~30% for streets', () => {
  assert.equal(walkMinutes(1), 16);
  assert.equal(walkMinutes(0), 1);
});
