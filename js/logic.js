// Pure functions: no DOM, no storage. Tested in tests/logic.test.js.

/** Summarise door crowd reports. Nulls (not zeros) when there are no reports. */
export function doorSummary(reports = []) {
  const count = reports.length;
  if (!count) return { count: 0, inRate: null, avgQueue: null, latestMinutesAgo: null };
  const ins = reports.filter(x => x.outcome === 'in').length;
  const avgQueue = Math.round(reports.reduce((s, x) => s + (x.queueMin || 0), 0) / count);
  const latestMinutesAgo = Math.min(...reports.map(x => x.minutesAgo));
  return { count, inRate: ins / count, avgQueue, latestMinutesAgo };
}

// How well a club's scene fits a preferred scene (0..1).
const SCENE_FIT = {
  'queer-led': { 'queer-led': 1, 'queer-friendly': 0.6, 'mixed': 0.2 },
  'queer-friendly': { 'queer-led': 0.8, 'queer-friendly': 1, 'mixed': 0.4 },
  'mixed': { 'queer-led': 0.3, 'queer-friendly': 0.7, 'mixed': 1 }
};
const BUDGET_MAX_ENTRY = { low: 12, mid: 20, high: Infinity };

/**
 * Score 0-100. Weights: genre 35, age 15, scene 20, budget 20, door 10.
 * Budget: full points in budget, half up to €3 over, none beyond.
 * prefs = { ageRange:[min,max], genres:[], scene:'queer-led'|'queer-friendly'|'mixed'|'any', budget:'low'|'mid'|'high', strictDoorOk:boolean }
 */
export function scoreClub(prefs, club) {
  const genres = prefs.genres || [];
  const overlap = club.genres.filter(g => genres.includes(g)).length;
  const genre = genres.length === 0 ? 0.5 : overlap === 0 ? 0 : 0.6 + 0.4 * (overlap / club.genres.length);

  const [pMin, pMax] = prefs.ageRange || [18, 99];
  const [cMin, cMax] = club.crowdAge;
  const ageOverlap = Math.max(0, Math.min(pMax, cMax) - Math.max(pMin, cMin));
  const age = ageOverlap / (cMax - cMin);

  const scene = !prefs.scene || prefs.scene === 'any' ? 1 : SCENE_FIT[prefs.scene][club.scene];
  const maxEntry = BUDGET_MAX_ENTRY[prefs.budget] ?? Infinity;
  const budget = club.prices.entry <= maxEntry ? 1 : club.prices.entry <= maxEntry + 3 ? 0.5 : 0;
  const door = prefs.strictDoorOk ? 1 : (5 - club.door) / 4;

  return Math.round(35 * genre + 15 * age + 20 * scene + 20 * budget + 10 * door);
}

/** Clubs sorted by score, highest first. Each returned club gets a `score`. Never drops clubs. */
export function recommend(prefs, clubs) {
  return clubs.map(c => ({ ...c, score: scoreClub(prefs, c) })).sort((a, b) => b.score - a.score);
}

/** Great-circle distance in km. */
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371, rad = d => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

const SCENE_LABEL = { 'queer-led': 'Queer-led', 'queer-friendly': 'Queer-friendly', 'mixed': 'Mixed crowd' };

/** Short reasons why a club matches, for the "For you" cards. */
export function matchReasons(prefs, club) {
  const out = club.genres.filter(g => (prefs.genres || []).includes(g));
  if (prefs.scene && prefs.scene !== 'any' && (SCENE_FIT[prefs.scene]?.[club.scene] ?? 0) >= 0.7) out.push(SCENE_LABEL[club.scene]);
  const [pMin, pMax] = prefs.ageRange || [18, 99];
  if (Math.min(pMax, club.crowdAge[1]) - Math.max(pMin, club.crowdAge[0]) >= 3) out.push('Your age group');
  if (club.prices.entry <= (BUDGET_MAX_ENTRY[prefs.budget] ?? Infinity)) out.push('In budget');
  if (!prefs.strictDoorOk && club.door <= 2) out.push('Easy door');
  return out;
}

const SIX_HOURS = 6 * 3600000;

/** Your own reports (with `ts`) first, as minutesAgo, then the club's sample reports. */
export function mergeReports(clubReports = [], myReports = [], now = Date.now()) {
  const mine = myReports
    .filter(x => now - x.ts <= SIX_HOURS)
    .map(x => ({ outcome: x.outcome, queueMin: x.queueMin, minutesAgo: Math.round((now - x.ts) / 60000), mine: true }))
    .sort((a, b) => a.minutesAgo - b.minutesAgo);
  return [...mine, ...clubReports];
}

/** "just now" for this minute, otherwise "N min ago". */
export function minutesAgoLabel(minutes) {
  return minutes < 1 ? 'just now' : `${minutes} min ago`;
}

const BACK_TABS = { foryou: 'For you', tonight: 'Tonight', map: 'Map', favs: 'Favourites' };

/** Where a club page's back link goes: the main tab you came from, Tonight if unknown. */
export function backLinkFor(lastTab) {
  const tab = BACK_TABS[lastTab] ? lastTab : 'tonight';
  return { href: `#${tab}`, label: BACK_TABS[tab] };
}

/** The questionnaire email is optional: empty is fine, otherwise it must look like name@domain.tld. */
export function isOptionalEmailValid(email) {
  const e = (email || '').trim();
  return e === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

/**
 * The night's date in Berlin as YYYY-MM-DD. Before 06:00 still counts as the
 * previous night, so at 2am on Saturday "tonight" is Friday's party.
 */
export function berlinToday(now = new Date()) {
  const shifted = new Date(now.getTime() - 6 * 3600000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(shifted);
}

/** Every act of an event, whether it lists floors or one line-up. */
export function actsOf(event) {
  return event.floors ? event.floors.flatMap(f => f.lineup) : (event.lineup || []);
}

/** A club's events from `today` on, soonest first (unknown start times last within a day). */
export function upcomingEvents(club, today) {
  return (club.events || [])
    .filter(e => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.start || '99').localeCompare(b.start || '99'));
}

/** The club's next event from `today` on, or null when nothing is published. */
export function nextEvent(club, today) {
  return upcomingEvents(club, today)[0] || null;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Tonight", "Tomorrow", otherwise "Fri 4 Dec". Both dates are YYYY-MM-DD. */
export function dayLabel(date, today) {
  if (date === today) return 'Tonight';
  const d = new Date(`${date}T12:00:00Z`);
  if (Math.round((d - new Date(`${today}T12:00:00Z`)) / 86400000) === 1) return 'Tomorrow';
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

/** "A b2b B" becomes ["A", "B"]; a single act stays as one name. */
export function b2bParts(act) {
  return String(act).split(/\s+b2b\s+/i);
}

const NOT_AN_ARTIST = /^(special guest|surprise resident|guest djs?|community djs?|more tba|tba)\b/i;

/** Spotify search link for one artist name, without "(live)". Null for placeholders such as "Special Guest". */
export function spotifySearchUrl(name) {
  const clean = String(name ?? '').replace(/\((live|all night long)\)/gi, '').trim();
  if (!clean || NOT_AN_ARTIST.test(clean)) return null;
  return `https://open.spotify.com/search/${encodeURIComponent(clean)}`;
}

/** Rough walking minutes for a straight-line distance (streets add ~30%, 5 km/h). */
export function walkMinutes(km) {
  return Math.max(1, Math.round((km * 1.3 / 5) * 60));
}

export const EVENT_KINDS = ['club', 'concert', 'karaoke', 'quiz', 'stage'];

/** The club's next club night (DJ or dance night) from `today` on, or null. */
export function nextClubNight(club, today) {
  return upcomingEvents(club, today).find(e => e.kind === 'club') || null;
}

/** Shared genres over all genres of both clubs, 0..1. */
export function genreOverlap(a, b) {
  const all = new Set([...a.genres, ...b.genres]);
  return all.size ? a.genres.filter(g => b.genres.includes(g)).length / all.size : 0;
}

// Minutes after noon, so 23:59 > 22:00 and 01:00 is late, not early. Unknown start: 22:00.
const nightMinutes = t => {
  if (!t) return 600;
  const [h, m] = t.split(':').map(Number);
  return ((h + 12) % 24) * 60 + m;
};

/**
 * Alternatives after being turned away at `rejected` on `night` (one of its events).
 * Looks at club nights (kind 'club') on the same date at the `nearest` closest clubs with
 * an easier door (same door level only if none is easier).
 * Vibe = 60% shared genres with the rejected club, 25% start time (an afternoon party
 * that began hours before you were turned away scores low), 15% the user's answers.
 * closest = nearest club night; best = highest vibe with at least one shared genre
 * (can be the same pick as closest). Picks are { club, km, event, vibe, sharedGenres }.
 */
export function planB(rejected, night, clubs, prefs, nearest = 10) {
  const turnedAway = nightMinutes(night.start) + 60;
  const open = clubs
    .filter(c => c.id !== rejected.id)
    .map(c => ({ club: c, km: distanceKm(rejected.lat, rejected.lng, c.lat, c.lng),
      events: (c.events || []).filter(e => e.date === night.date && e.kind === 'club') }))
    .filter(x => x.events.length);
  const easier = open.filter(x => x.club.door < rejected.door);
  const pool = (easier.length ? easier : open.filter(x => x.club.door <= rejected.door))
    .sort((a, b) => a.km - b.km)
    .slice(0, nearest);
  const picks = pool.flatMap(({ club, km, events }) => {
    const genre = genreOverlap(rejected, club);
    const fit = scoreClub(prefs || {}, club) / 100;
    const sharedGenres = rejected.genres.filter(g => club.genres.includes(g));
    return events.map(event => {
      const startedAgo = turnedAway - nightMinutes(event.start);
      const time = startedAgo <= 180 ? 1 : Math.max(0, 1 - (startedAgo - 180) / 240);
      return { club, km, event, sharedGenres, vibe: Math.round(100 * (0.6 * genre + 0.25 * time + 0.15 * fit)) };
    });
  });
  const byVibe = (a, b) => b.vibe - a.vibe || a.km - b.km;
  const closest = [...picks].sort((a, b) => a.km - b.km || b.vibe - a.vibe)[0] || null;
  const best = picks.filter(p => p.sharedGenres.length).sort(byVibe)[0] || null;
  return { date: night.date, closest, best, easierDoor: easier.length > 0 };
}

/** Message for a geolocation error. code 1 = permission denied. Returns null when a good fix already exists. */
export function locationErrorMessage(code, hasFix) {
  if (code === 1) return 'Location off. Allow location access to see where you are. All clubs are still shown.';
  return hasFix ? null : "Couldn't find you right now. All clubs are still shown.";
}
