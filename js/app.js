// Nachtplan prototype: screens and routing.
// Routes: #welcome #onboarding #foryou #tonight #map #map-<clubId> #club-<clubId> #favs #profile
import { CLUBS, PROMOTERS, GENRES, LINEUPS_CHECKED } from './data.js';
import { recommend, matchReasons, isOptionalEmailValid, backLinkFor,
  berlinToday, upcomingEvents, nextEvent, dayLabel, actsOf, b2bParts, spotifySearchUrl,
  planB, nextClubNight, walkMinutes } from './logic.js';
import { store } from './store.js';

const view = document.getElementById('view');
const tabbar = document.getElementById('tabbar');
const LOCATE_ICON = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
let lastTab = null; // main tab the user was last on, for the club page back link

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = n => (n == null ? '–' : `€${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')}`);
const clubById = id => CLUBS.find(c => c.id === id);
const promoterById = id => PROMOTERS.find(p => p.id === id);
const DOOR_WORD = { 1: 'Easy', 2: 'Relaxed', 3: 'Selective', 4: 'Strict', 5: 'Very strict' };
const SCENE_WORD = { 'queer-led': 'Queer-led', 'queer-friendly': 'Queer-friendly', 'mixed': 'Mixed' };

const getPrefs = () => store.get('prefs');
const getFavs = () => store.get('favs', { clubs: [], promoters: [] });
const setFavs = f => store.set('favs', f);

const doorMeter = lvl => `<span class="door lvl-${lvl}" aria-label="Door ${lvl} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= lvl ? 'on' : ''}"></i>`).join('')}</span>`;
const sceneTag = s => `<span class="tag scene ${s}">${SCENE_WORD[s]}</span>`;

/* ---------- events and line-ups (real, from club websites) ---------- */
const CHECKED_LABEL = dayLabel(LINEUPS_CHECKED, '') ; // e.g. "Mon 30 Nov"
const startLabel = e => (e.start ? `from ${e.start}` : 'time on the club site');
const sortByNextEvent = (clubs, today) => [...clubs].sort((a, b) =>
  (nextEvent(a, today)?.date || '9999').localeCompare(nextEvent(b, today)?.date || '9999'));

/** One act; each artist in a "b2b" pair links to a Spotify search unless the event says no. */
function actHtml(act, spotify) {
  return b2bParts(act).map(name => {
    const url = spotify ? spotifySearchUrl(name) : null;
    return url ? `<a class="spotify" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Search ${esc(name)} on Spotify">${esc(name)}</a>` : esc(name);
  }).join(' b2b ');
}

function lineupHtml(e) {
  const spotify = e.spotify !== false;
  const list = acts => `<ul class="lineup">${acts.map(a => `<li><span>${actHtml(a, spotify)}</span></li>`).join('')}</ul>`;
  if (e.floors) return e.floors.map(f => `<p class="floor">${esc(f.name)}</p>${list(f.lineup)}`).join('');
  return e.lineup.length ? list(e.lineup) : '<p class="muted">No separate line-up listed. See the club site.</p>';
}

function eventBlock(e, today) {
  return `
    <div class="event-block">
      <p class="event-when"><b>${esc(dayLabel(e.date, today))}</b> · ${esc(startLabel(e))}</p>
      <p style="font-size:1.05rem;font-weight:600">${esc(e.title)}</p>
      ${lineupHtml(e)}
      <p class="muted" style="font-size:.8rem">
        ${e.ticketUrl ? `<a href="${esc(e.ticketUrl)}" target="_blank" rel="noopener">Tickets</a> · ` : ''}<a href="${esc(e.source)}" target="_blank" rel="noopener">Source: club website</a>
      </p>
    </div>`;
}

let toastTimer;
function toast(title, body) {
  const el = document.getElementById('toast');
  el.innerHTML = `<span class="bell">🔔</span><div><b>${esc(title)}</b><span class="muted">${esc(body)}</span></div>`;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
}

function toggleFav(kind, id) {
  const f = getFavs();
  const list = new Set(f[kind]);
  const adding = !list.has(id);
  adding ? list.add(id) : list.delete(id);
  f[kind] = [...list];
  setFavs(f);
  const name = kind === 'clubs' ? clubById(id)?.name : promoterById(id)?.name;
  if (adding) toast(`Following ${name}`, ` You'll get a notification when ${name} announces an event.`);
  return adding;
}

/* ---------- shared card ---------- */
function clubCard(club, { score = null, prefs = null } = {}) {
  const favs = getFavs();
  const reasons = prefs ? matchReasons(prefs, club) : [];
  const today = berlinToday();
  const next = nextEvent(club, today);
  return `
  <article class="card club-card">
    <div class="head">
      <div>
        <h3><a href="#club-${club.id}" style="text-decoration:none">${esc(club.name)}</a></h3>
        <p class="event">${next ? `<b>${esc(dayLabel(next.date, today))}</b> · ${esc(next.title)} · ${esc(club.district)}` : `${esc(club.district)} · no line-up published this week`}</p>
      </div>
      ${score != null ? `<span class="match" title="How well this matches your answers">${score}% match</span>` : ''}
      <button class="icon-btn" data-fav-club="${club.id}" aria-pressed="${favs.clubs.includes(club.id)}" aria-label="Follow ${esc(club.name)}">♥</button>
    </div>
    ${next && actsOf(next).length ? `<p class="djs">${actsOf(next).slice(0, 4).map(esc).join(' · ')}${actsOf(next).length > 4 ? ' …' : ''}</p>` : ''}
    <div class="tags">${sceneTag(club.scene)}${club.genres.map(g => `<span class="tag">${esc(g)}</span>`).join('')}</div>
    <div class="facts">
      <div class="fact"><div class="k">Entry</div><div class="v mono">${euro(club.prices.entry)}</div></div>
      <div class="fact"><div class="k">Door</div><div class="v">${doorMeter(club.door)}</div></div>
      <div class="fact"><div class="k">Crowd</div><div class="v mono">${club.crowdAge[0]}–${club.crowdAge[1]}</div></div>
    </div>
    ${reasons.length ? `<p class="reasons">✓ ${reasons.map(esc).join(' · ')}</p>` : ''}
    <a class="btn ghost block" href="#club-${club.id}">${next ? 'See line-up' : 'See club'}</a>
  </article>`;
}

function wireFavButtons(root = view) {
  root.querySelectorAll('[data-fav-club]').forEach(b => b.onclick = e => {
    e.preventDefault();
    b.setAttribute('aria-pressed', toggleFav('clubs', b.dataset.favClub));
  });
  root.querySelectorAll('[data-fav-promoter]').forEach(b => b.onclick = e => {
    e.preventDefault();
    const on = toggleFav('promoters', b.dataset.favPromoter);
    b.setAttribute('aria-pressed', on);
    if (b.dataset.label) b.textContent = on ? 'Following' : 'Follow';
  });
}

/* ---------- welcome + onboarding ---------- */
function renderWelcome() {
  view.innerHTML = `
  <section class="welcome">
    <div class="moon" aria-hidden="true"></div>
    <h1>Know what tonight will be like before you leave the house.</h1>
    <p class="muted">Every Berlin club in one place: who's playing, how the door is right now, what it costs, the crowd and the vibe.</p>
    <ul>
      <li>Who's playing this week, straight from each club's own site</li>
      <li>Door strictness from 1 (easy) to 5 (hardest), with live queue reports coming soon</li>
      <li>Entry, drink and table prices</li>
      <li>Crowd age, dress code, queer-led or mixed</li>
      <li>A map of everything near you</li>
    </ul>
    <a class="btn block" href="#onboarding">Get started</a>
    <p class="muted" style="font-size:.85rem">Takes about 30 seconds. Student prototype: line-ups are real, read from each club's website on ${CHECKED_LABEL}. Prices and door levels are demo data.</p>
  </section>`;
}

const AGE_BANDS = [
  { id: '18-22', label: '18–22', range: [18, 22] },
  { id: '23-27', label: '23–27', range: [23, 27] },
  { id: '28-32', label: '28–32', range: [28, 32] },
  { id: '33-39', label: '33–39', range: [33, 39] },
  { id: '40+', label: '40+', range: [40, 60] }
];
const SCENES = [
  { id: 'queer-led', label: 'Queer-led', hint: 'Parties run by and for the queer community' },
  { id: 'queer-friendly', label: 'Queer-friendly', hint: 'Mixed crowd with an explicitly queer-welcoming policy' },
  { id: 'mixed', label: 'Mixed', hint: 'Anything goes' },
  { id: 'any', label: 'No preference', hint: 'Show me everything' }
];
const BUDGETS = [
  { id: 'low', label: 'Low', hint: 'Entry up to €12' },
  { id: 'mid', label: 'Medium', hint: 'Entry up to €20' },
  { id: 'high', label: 'Doesn\'t matter', hint: 'Including table service' }
];
const NIGHTS = ['Thu', 'Fri', 'Sat', 'Sun'];

let draft = null;
let stepIndex = 0;

const STEPS = [
  {
    title: 'First, who are you?',
    valid: d => d.name.trim() && d.ageBand && isOptionalEmailValid(d.email),
    html: d => `
      <label class="field">First name<input type="text" id="ob-name" value="${esc(d.name)}" autocomplete="given-name" maxlength="30"></label>
      <label class="field">Email <span class="muted" style="font-weight:400">(optional, for event alerts)</span><input type="email" id="ob-email" value="${esc(d.email)}" autocomplete="email" aria-describedby="ob-email-err"><small id="ob-email-err" class="muted" role="alert" ${isOptionalEmailValid(d.email) ? 'hidden' : ''}>That email doesn't look right. Fix it or leave it empty.</small></label>
      <div class="field"><span style="font-weight:600;font-size:.92rem">Age</span>
        <div class="chips">${AGE_BANDS.map(a => `<button class="chip" data-age="${a.id}" aria-pressed="${d.ageBand === a.id}">${a.label}</button>`).join('')}</div>
      </div>`,
    wire: d => {
      document.getElementById('ob-name').oninput = e => { d.name = e.target.value; refreshNext(); };
      const email = document.getElementById('ob-email');
      const emailErr = document.getElementById('ob-email-err');
      email.oninput = () => {
        d.email = email.value;
        if (isOptionalEmailValid(d.email)) emailErr.hidden = true;
        refreshNext();
      };
      email.onchange = () => { emailErr.hidden = isOptionalEmailValid(d.email); };
      view.querySelectorAll('[data-age]').forEach(b => b.onclick = () => { d.ageBand = b.dataset.age; renderOnboarding(); });
    }
  },
  {
    title: 'What do you like to dance to?',
    sub: 'Pick as many as you like.',
    valid: d => d.genres.length > 0,
    html: d => `<div class="chips">${GENRES.map(g => `<button class="chip" data-genre="${esc(g)}" aria-pressed="${d.genres.includes(g)}">${esc(g)}</button>`).join('')}</div>`,
    wire: d => view.querySelectorAll('[data-genre]').forEach(b => b.onclick = () => {
      const g = b.dataset.genre;
      d.genres = d.genres.includes(g) ? d.genres.filter(x => x !== g) : [...d.genres, g];
      renderOnboarding();
    })
  },
  {
    title: 'What kind of crowd?',
    valid: d => !!d.scene,
    html: d => `<div class="options">${SCENES.map(s => `<button class="option" data-scene="${s.id}" aria-pressed="${d.scene === s.id}"><b>${s.label}</b><small>${s.hint}</small></button>`).join('')}</div>`,
    wire: d => view.querySelectorAll('[data-scene]').forEach(b => b.onclick = () => { d.scene = b.dataset.scene; renderOnboarding(); })
  },
  {
    title: 'What\'s your budget for a night?',
    valid: d => !!d.budget,
    html: d => `<div class="options">${BUDGETS.map(s => `<button class="option" data-budget="${s.id}" aria-pressed="${d.budget === s.id}"><b>${s.label}</b><small>${s.hint}</small></button>`).join('')}</div>`,
    wire: d => view.querySelectorAll('[data-budget]').forEach(b => b.onclick = () => { d.budget = b.dataset.budget; renderOnboarding(); })
  },
  {
    title: 'Which nights do you usually go out?',
    sub: 'We use this to time your alerts.',
    valid: d => d.nights.length > 0,
    html: d => `<div class="chips">${NIGHTS.map(n => `<button class="chip" data-night="${n}" aria-pressed="${d.nights.includes(n)}">${n}</button>`).join('')}</div>`,
    wire: d => view.querySelectorAll('[data-night]').forEach(b => b.onclick = () => {
      const n = b.dataset.night;
      d.nights = d.nights.includes(n) ? d.nights.filter(x => x !== n) : [...d.nights, n];
      renderOnboarding();
    })
  },
  {
    title: 'Happy to queue for a strict door?',
    sub: 'Some of Berlin\'s best clubs turn lots of people away.',
    valid: d => d.strictDoorOk !== null,
    html: d => `<div class="options">
      <button class="option" data-door="yes" aria-pressed="${d.strictDoorOk === true}"><b>Yes, it's worth it</b><small>Show me the famous ones too</small></button>
      <button class="option" data-door="no" aria-pressed="${d.strictDoorOk === false}"><b>No, I want to get in</b><small>Favour easy and relaxed doors</small></button>
    </div>`,
    wire: d => view.querySelectorAll('[data-door]').forEach(b => b.onclick = () => { d.strictDoorOk = b.dataset.door === 'yes'; renderOnboarding(); })
  }
];

function refreshNext() {
  const next = document.getElementById('ob-next');
  if (next) next.disabled = !STEPS[stepIndex].valid(draft);
}

function startOnboarding() {
  const p = getPrefs();
  draft = p ? { ...p, genres: [...p.genres], nights: [...p.nights] }
    : { name: '', email: '', ageBand: null, genres: [], scene: null, budget: null, nights: [], strictDoorOk: null };
  stepIndex = 0;
  renderOnboarding();
}

function renderOnboarding() {
  if (!draft) return startOnboarding();
  const step = STEPS[stepIndex];
  const last = stepIndex === STEPS.length - 1;
  view.innerHTML = `
  <section class="step">
    <div class="progress" aria-label="Step ${stepIndex + 1} of ${STEPS.length}"><i style="width:${((stepIndex + 1) / STEPS.length) * 100}%"></i></div>
    <span class="eyebrow">Step ${stepIndex + 1} of ${STEPS.length}</span>
    <h1>${step.title}</h1>
    ${step.sub ? `<p class="muted">${step.sub}</p>` : ''}
    ${step.html(draft)}
    <div class="step-nav">
      ${stepIndex > 0 ? '<button class="btn ghost" id="ob-back">Back</button>' : ''}
      <button class="btn" id="ob-next">${last ? 'Show my clubs' : 'Next'}</button>
    </div>
  </section>`;
  step.wire(draft);
  refreshNext();
  const back = document.getElementById('ob-back');
  if (back) back.onclick = () => { stepIndex--; renderOnboarding(); };
  document.getElementById('ob-next').onclick = () => {
    if (!step.valid(draft)) return;
    if (!last) { stepIndex++; renderOnboarding(); return; }
    const band = AGE_BANDS.find(a => a.id === draft.ageBand);
    store.set('prefs', { ...draft, name: draft.name.trim(), ageRange: band.range, createdAt: new Date().toISOString() });
    draft = null;
    location.hash = '#foryou';
  };
}

/* ---------- For you ---------- */
function renderForYou() {
  const prefs = getPrefs();
  // Only clubs with something published this week; the line-ups are real, so empty clubs can't be "your night".
  const today = berlinToday();
  const ranked = recommend(prefs, CLUBS.filter(c => nextEvent(c, today)));
  const top = ranked.slice(0, 6);
  view.innerHTML = `
    <section style="display:flex;flex-direction:column;gap:6px">
      <span class="eyebrow">This week · Berlin</span>
      <h1>Hey ${esc(prefs.name)}, here's your night.</h1>
      <p class="muted">Picked from your answers: ${prefs.genres.map(esc).join(', ')} · ${SCENES.find(s => s.id === prefs.scene)?.label} · ${BUDGETS.find(b => b.id === prefs.budget)?.hint.toLowerCase()}.</p>
    </section>
    <div class="list">${top.map(c => clubCard(c, { score: c.score, prefs })).join('')}</div>
    <a class="btn ghost block" href="#tonight">See all ${CLUBS.length} clubs</a>`;
  wireFavButtons();
}

/* ---------- Tonight ---------- */
const filters = { genre: '', scene: '', maxEntry: '' };
function renderTonight() {
  const today = berlinToday();
  const list = sortByNextEvent(CLUBS, today).filter(c =>
    (!filters.genre || c.genres.includes(filters.genre)) &&
    (!filters.scene || c.scene === filters.scene) &&
    (!filters.maxEntry || c.prices.entry <= +filters.maxEntry));
  view.innerHTML = `
    <section style="display:flex;flex-direction:column;gap:6px">
      <span class="eyebrow">${list.length} of ${CLUBS.length} clubs · ${CLUBS.filter(c => nextEvent(c, today)?.date === today).length} open tonight</span>
      <h1>Tonight in Berlin</h1>
      <p class="muted">Clubs with something on tonight come first, then the rest of the week.</p>
    </section>
    <div class="filters">
      <select id="f-genre" aria-label="Genre"><option value="">All music</option>${GENRES.map(g => `<option ${filters.genre === g ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>
      <select id="f-scene" aria-label="Crowd"><option value="">Any crowd</option>${Object.entries(SCENE_WORD).map(([k, v]) => `<option value="${k}" ${filters.scene === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <select id="f-entry" aria-label="Max entry"><option value="">Any price</option>${[10, 15, 20].map(n => `<option value="${n}" ${filters.maxEntry == n ? 'selected' : ''}>Up to €${n}</option>`).join('')}</select>
    </div>
    <div class="list">${list.length ? list.map(c => clubCard(c)).join('') : `<div class="empty"><p>No clubs match these filters.</p><button class="btn ghost" id="f-clear">Clear filters</button></div>`}</div>`;
  document.getElementById('f-genre').onchange = e => { filters.genre = e.target.value; renderTonight(); };
  document.getElementById('f-scene').onchange = e => { filters.scene = e.target.value; renderTonight(); };
  document.getElementById('f-entry').onchange = e => { filters.maxEntry = e.target.value; renderTonight(); };
  const clear = document.getElementById('f-clear');
  if (clear) clear.onclick = () => { filters.genre = filters.scene = filters.maxEntry = ''; renderTonight(); };
  wireFavButtons();
}

/* ---------- Club detail ---------- */
function altPick(label, pick) {
  const { club, km, event, sharedGenres } = pick;
  const len = km < 1 ? `${Math.max(50, Math.round(km * 20) * 50)} m` : `${km.toFixed(1).replace('.', ',')} km`;
  const dist = km < 3 ? `${len} · ~${walkMinutes(km)} min walk` : len;
  const acts = actsOf(event);
  return `
    <div class="alt">
      <span class="eyebrow">${label}</span>
      <p><a href="#club-${club.id}"><b>${esc(club.name)}</b></a> <span class="muted mono">${dist}</span></p>
      <p class="muted">${esc(event.title)} · ${esc(startLabel(event))} · Door ${doorMeter(club.door)}</p>
      <p class="muted">${sharedGenres.length ? `Same sound: ${sharedGenres.map(esc).join(', ')}` : `Different sound: ${club.genres.map(esc).join(', ')}`}</p>
      ${acts.length ? `<p class="djs">${acts.slice(0, 3).map(esc).join(' · ')}${acts.length > 3 ? ' …' : ''}</p>` : ''}
    </div>`;
}

function planBBlock(club, today) {
  const night = nextClubNight(club, today);
  if (!night) return '';
  const day = dayLabel(night.date, today);
  const { closest, best, easierDoor } = planB(club, night, CLUBS, getPrefs());
  const when = day === 'Tonight' ? 'tonight' : day === 'Tomorrow' ? 'tomorrow' : `on ${day}`;
  let body;
  if (!closest) body = `<p class="muted">No other club night with an easier door ${when}.</p>`;
  else {
    const intro = easierDoor ? `Club nights ${when} with an easier door than ${esc(club.name)}.` : `No easier door ${when}, so these have the same door level.`;
    const same = best && best.club.id === closest.club.id && best.event === closest.event;
    body = `<p class="muted" style="font-size:.85rem">${intro}</p>
      ${same ? altPick('Closest and best match', closest) : altPick('Closest', closest) + (best ? altPick('Best match for the vibe', best) : `<p class="muted" style="font-size:.85rem">No other club night nearby with the same sound ${when}.</p>`)}`;
  }
  return `
    <details class="planb">
      <summary>Turned away ${when}? See alternatives</summary>
      <p class="muted" style="font-size:.85rem">${esc(club.name)} ${when}: ${esc(night.title)}</p>
      ${body}
    </details>`;
}

function doorBlock(club, today) {
  return `
  <section class="card door-big">
    <span class="eyebrow">Door strictness</span>
    <p>${doorMeter(club.door)} <b style="margin-left:6px">${DOOR_WORD[club.door]}</b> <span class="muted mono">${club.door} of 5</span></p>
    <p class="muted" style="font-size:.85rem">1 is easy, 5 is the hardest door in Berlin.</p>
    <div class="upcoming">
      <span class="tag">Upcoming feature</span>
      <p><b>Live queue and door reports</b></p>
      <p class="muted">Soon people in line will share how long the queue is and whether they got in, so you know before you go.</p>
    </div>
    ${planBBlock(club, today)}
  </section>`;
}

function renderClub(id) {
  const club = clubById(id);
  if (!club) {
    view.innerHTML = `<div class="empty"><h2>Club not found</h2><p>This link may be old, or the club was removed.</p><a class="btn" href="#tonight">Back to tonight</a></div>`;
    return;
  }
  const favs = getFavs();
  const promoter = promoterById(club.promoterId);
  const p = club.prices;
  const today = berlinToday();
  const events = upcomingEvents(club, today);
  const next = events[0];
  const back = backLinkFor(lastTab);
  view.innerHTML = `
    <a href="${back.href}" class="muted" style="text-decoration:none">← ${back.label}</a>
    <section class="detail-head">
      <span class="eyebrow">${esc(club.district)}${next ? ` · next: ${esc(dayLabel(next.date, today))}` : ''}</span>
      <div class="promoter">
        <div><h1>${esc(club.name)}</h1></div>
        <button class="icon-btn" data-fav-club="${club.id}" aria-pressed="${favs.clubs.includes(club.id)}" aria-label="Follow ${esc(club.name)}">♥</button>
      </div>
      <div class="tags">${sceneTag(club.scene)}${club.genres.map(g => `<span class="tag">${esc(g)}</span>`).join('')}</div>
    </section>

    <div class="row">
      ${next?.ticketUrl
        ? `<a class="btn" href="${esc(next.ticketUrl)}" target="_blank" rel="noopener">Tickets for ${esc(dayLabel(next.date, today))}</a>`
        : club.website ? `<a class="btn ghost" href="${esc(club.website)}" target="_blank" rel="noopener">Club website</a>`
        : `<span class="btn ghost" aria-disabled="true">No presale listed</span>`}
      <a class="btn ghost" href="#map-${club.id}">Show on map</a>
    </div>

    ${doorBlock(club, today)}

    <section class="card">
      <span class="eyebrow">Line-up this week</span>
      ${events.length
        ? `${events.map(e => eventBlock(e, today)).join('')}
           ${events.some(e => e.spotify !== false && actsOf(e).length) ? '<p class="muted" style="font-size:.8rem">Tap an artist to search them on Spotify.</p>' : ''}`
        : `<p>No line-up published for this week.</p><p class="muted">${club.website ? `Check <a href="${esc(club.website)}" target="_blank" rel="noopener">the club's website</a> for updates.` : 'We could not reach this club\'s website.'}</p>`}
      ${promoter ? `<div class="promoter">
        <div><span class="eyebrow">Promoter (demo)</span><p><b>${esc(promoter.name)}</b></p><p class="muted" style="font-size:.9rem">${esc(promoter.description)}</p></div>
        <button class="btn ghost" data-fav-promoter="${promoter.id}" data-label="1" aria-pressed="${favs.promoters.includes(promoter.id)}">${favs.promoters.includes(promoter.id) ? 'Following' : 'Follow'}</button>
      </div>` : ''}
    </section>

    <section class="card">
      <span class="eyebrow">Good to know</span>
      <div class="facts">
        <div class="fact"><div class="k">Crowd age</div><div class="v mono">${club.crowdAge[0]}–${club.crowdAge[1]}</div></div>
        <div class="fact"><div class="k">Scene</div><div class="v">${SCENE_WORD[club.scene]}</div></div>
        <div class="fact"><div class="k">Door</div><div class="v">${DOOR_WORD[club.door]}</div></div>
      </div>
      <p><b>Dress code:</b> ${esc(club.dressCode)}</p>
    </section>

    <section class="card">
      <span class="eyebrow">Prices</span>
      <table class="price-table">
        <tr><td>Entry</td><td>${euro(p.entry)}</td></tr>
        <tr><td>Beer (0.5 l)</td><td>${euro(p.beer)}</td></tr>
        <tr><td>Longdrink</td><td>${euro(p.longdrink)}</td></tr>
        <tr><td>Table (min. spend)</td><td>${p.table ? euro(p.table) : 'No tables'}</td></tr>
      </table>
    </section>
    <p class="muted" style="font-size:.8rem">Line-ups are real, read from the club's website on ${CHECKED_LABEL}. Prices, door strictness, crowd and promoter are demo data.</p>`;

  wireFavButtons();
}

/* ---------- Map ---------- */
let mapModule = null;
function renderMapView(focusId) {
  view.innerHTML = `
    <section style="display:flex;flex-direction:column;gap:6px">
      <span class="eyebrow">${CLUBS.length} clubs</span>
      <h1>Map</h1>
    </section>
    <div class="map-tools">
      <button class="btn ghost" id="locate">${LOCATE_ICON} Show where I am</button>
      <span class="map-note" id="map-note"></span>
    </div>
    <div class="legend"><span class="ql">Queer-led</span><span class="qf">Queer-friendly</span><span class="mx">Mixed</span></div>
    <div class="map-wrap"><div id="map"></div></div>`;
  import('./map.js')
    .then(m => {
      mapModule = m;
      const el = document.getElementById('map');
      if (!el) return; // user already left the map
      m.renderMap(el, CLUBS, {
      focusId,
      locateButton: document.getElementById('locate'),
      note: document.getElementById('map-note')
      });
    })
    .catch(() => { const el = document.getElementById('map'); if (el) el.innerHTML = '<div class="empty"><p>Map couldn\'t load, check your connection.</p></div>'; });
}

/* ---------- Favourites ---------- */
function renderFavs() {
  const favs = getFavs();
  const clubs = favs.clubs.map(clubById).filter(Boolean);
  const promoters = favs.promoters.map(promoterById).filter(Boolean);
  view.innerHTML = `
    <section style="display:flex;flex-direction:column;gap:6px">
      <span class="eyebrow">You follow ${clubs.length + promoters.length}</span>
      <h1>Favourites</h1>
      <p class="muted">Follow clubs and promoters to get a notification when they announce a party.</p>
    </section>
    <div class="row">
      <button class="btn" id="simulate" ${clubs.length + promoters.length ? '' : 'disabled'}>Simulate a notification</button>
      <button class="btn ghost" id="push">Allow phone notifications</button>
    </div>
    <h2>Promoters</h2>
    ${promoters.length ? `<div class="list">${promoters.map(p => `
      <div class="card promoter"><div><b>${esc(p.name)}</b><p class="muted" style="font-size:.9rem">${esc(p.description)}</p></div>
      <button class="btn ghost" data-fav-promoter="${p.id}" data-label="1" aria-pressed="true">Following</button></div>`).join('')}</div>`
      : `<div class="card empty"><p>No promoters yet. Open a club and tap <b>Follow</b> next to the promoter.</p></div>`}
    <h2>Clubs</h2>
    ${clubs.length ? `<div class="list">${clubs.map(c => clubCard(c)).join('')}</div>`
      : `<div class="card empty"><p>No clubs yet. Tap ♥ on any club.</p><a class="btn ghost" href="#tonight">Browse tonight</a></div>`}`;
  wireFavButtons();
  document.getElementById('simulate').onclick = () => {
    const pool = [...promoters.map(p => ({ name: p.name, what: 'just announced a party for Saturday' })),
      ...clubs.map(c => {
        const e = nextEvent(c, berlinToday());
        return { name: c.name, what: e ? `${dayLabel(e.date, berlinToday())}: ${e.title}` : 'posted a new event' };
      })];
    const n = pool[Math.floor(Math.random() * pool.length)];
    toast(n.name, ` ${n.what}.`);
    try { if ('Notification' in window && Notification.permission === 'granted') new Notification(`Nachtplan · ${n.name}`, { body: n.what }); } catch (e) {}
  };
  document.getElementById('push').onclick = async () => {
    if (!('Notification' in window)) return toast('Not supported here', ' On iPhone, add Nachtplan to your home screen first.');
    try {
      const p = await Notification.requestPermission();
      toast(p === 'granted' ? 'Notifications on' : 'Notifications blocked', p === 'granted' ? ' Try "Simulate a notification".' : ' You can change this in your browser settings.');
    } catch (e) { toast('Notifications unavailable', ' Your browser refused the request.'); }
  };
}

/* ---------- Profile ---------- */
function renderProfile() {
  const p = getPrefs();
  view.innerHTML = `
    <section style="display:flex;flex-direction:column;gap:6px">
      <span class="eyebrow">Your profile</span>
      <h1>${esc(p.name)}</h1>
    </section>
    <section class="card">
      <table class="price-table">
        <tr><td>Age</td><td>${esc(p.ageBand)}</td></tr>
        <tr><td>Music</td><td>${p.genres.map(esc).join(', ')}</td></tr>
        <tr><td>Crowd</td><td>${SCENES.find(s => s.id === p.scene)?.label}</td></tr>
        <tr><td>Budget</td><td>${BUDGETS.find(b => b.id === p.budget)?.label}</td></tr>
        <tr><td>Nights out</td><td>${p.nights.join(', ')}</td></tr>
        <tr><td>Strict doors</td><td>${p.strictDoorOk ? 'Worth it' : 'Avoid'}</td></tr>
        <tr><td>Email</td><td>${esc(p.email) || '–'}</td></tr>
      </table>
    </section>
    <div class="row">
      <button class="btn" id="redo">Change my answers</button>
      <button class="btn ghost" id="reset">Delete my data</button>
    </div>
    <p id="reset-confirm" hidden class="card">Delete your answers and favourites? <span class="row" style="margin-top:10px"><button class="btn" id="reset-yes">Yes, delete</button><button class="btn ghost" id="reset-no">Cancel</button></span></p>
    <section class="card">
      <span class="eyebrow">What the app stores about you</span>
      <p class="muted" style="font-size:.9rem">In this prototype everything stays on your phone. In the real app this is the profile we'd use to pick clubs and time alerts.</p>
      <pre class="data">${esc(JSON.stringify({ prefs: p, favourites: getFavs() }, null, 2))}</pre>
    </section>`;
  document.getElementById('redo').onclick = () => { draft = null; location.hash = '#onboarding'; };
  document.getElementById('reset').onclick = () => {
    document.getElementById('reset-confirm').hidden = false;
    document.getElementById('reset-yes').focus();
  };
  document.getElementById('reset-no').onclick = () => { document.getElementById('reset-confirm').hidden = true; };
  document.getElementById('reset-yes').onclick = () => { store.clear(); location.hash = '#welcome'; };
}

/* ---------- router ---------- */
function route() {
  const hash = location.hash.slice(1) || 'foryou';
  const onboarded = !!getPrefs();
  const [name, ...rest] = hash.split('-');
  const arg = rest.join('-');

  if (!onboarded && name !== 'welcome' && name !== 'onboarding') { location.replace('#welcome'); return; }

  const tab = { foryou: 'foryou', tonight: 'tonight', club: 'tonight', map: 'map', favs: 'favs' }[name];
  tabbar.hidden = name === 'welcome' || name === 'onboarding';
  tabbar.querySelectorAll('a').forEach(a => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });

  if (['foryou', 'tonight', 'map', 'favs'].includes(name)) lastTab = name;
  if (name !== 'map') mapModule?.stopMap();

  switch (name) {
    case 'welcome': renderWelcome(); break;
    case 'onboarding': if (!draft) startOnboarding(); else renderOnboarding(); break;
    case 'foryou': renderForYou(); break;
    case 'tonight': renderTonight(); break;
    case 'club': renderClub(arg); break;
    case 'map': renderMapView(arg || null); break;
    case 'favs': renderFavs(); break;
    case 'profile': renderProfile(); break;
    default: view.innerHTML = `<div class="empty"><h2>Page not found</h2><a class="btn" href="#foryou">Go home</a></div>`;
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
