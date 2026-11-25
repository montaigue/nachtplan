# Nachtplan Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A clickable, phone-friendly Berlin nightlife prototype with sign-up questionnaire, personalised recommendations, tonight list, live map, club pages, door crowd reports, favourites and ticket links, plus a class business plan, published from a public GitHub repo on GitHub Pages.

**Architecture:** Static site, no build step. Pure logic lives in ES modules tested with `node --test`; UI is one `index.html` with hash routes rendered by `js/app.js`. All state (preferences, favourites, door reports added by the user) lives in localStorage behind a safe wrapper.

**Tech Stack:** HTML/CSS/vanilla JS (ES modules), Leaflet 1.9.4 from cdnjs + OpenStreetMap tiles, Node 22 built-in test runner, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-11-25-nachtplan-prototype-design.md`

## Global Constraints
- No build step, no npm dependencies. Tests run with `node --test tests/`.
- Every screen that shows club figures carries a visible "Demo data" label.
- Door shown as strictness + crowd reports. A percentage appears only together with "based on N reports".
- Scene labels exactly: `queer-led`, `queer-friendly`, `mixed`.
- Works at 375px width; no horizontal scroll.
- Local run: `python3 -m http.server 8000` (ES modules don't load from `file://`).

## Review Focus
1. localStorage blocked (private mode): the app still runs, onboarding just isn't remembered. Test: `store` falls back to memory when `localStorage` throws.
2. Location denied or unavailable: map still shows all clubs, with a note "Location off". Handled in Task 4; manual check.
3. A club with zero door reports: shows "No reports yet tonight", never "0%". Test in Task 1.
4. Preferences of "no preference" or empty music list: recommendations still return every club, sorted, never empty. Test in Task 1.
5. Unknown route such as `#club-doesnotexist`: shows a "Club not found" screen with a way back. Manual check in Task 3.

---

### Task 1: Sample data and pure logic

**Files:**
- Create: `js/data.js`, `js/logic.js`, `tests/logic.test.js`

**Interfaces:**
- Produces, `js/data.js`: `export const CLUBS` – array of `{ id, name, district, lat, lng, scene: 'queer-led'|'queer-friendly'|'mixed', genres: string[], dressCode, door: 1-5 (5 = strictest), crowdAge: [min,max] (range of 7-10 years), prices: { entry, beer, longdrink, table|null }, tonight: { title, djs: string[], promoterId, start, ticketUrl|null }, reports: [{ outcome: 'in'|'out', queueMin, minutesAgo }] }`. About 20 real Berlin clubs with approximate coordinates; invented events and prices.
- `export const PROMOTERS` – `[{ id, name, description }]`. `export const GENRES` – the list used by the questionnaire.
- Produces, `js/logic.js`:
  - `doorSummary(reports) -> { count, inRate|null, avgQueue|null, latestMinutesAgo|null }`
  - `scoreClub(prefs, club) -> number` (0-100) with prefs `{ ageRange:[min,max], genres:string[], scene:'queer-led'|'queer-friendly'|'mixed'|'any', budget:'low'|'mid'|'high', strictDoorOk:boolean }`. Weights: genre overlap 40, age overlap 20, scene 20, budget 10, door 10.
  - `recommend(prefs, clubs) -> clubs sorted by score desc, each with .score`
  - `distanceKm(lat1,lng1,lat2,lng2) -> number` (haversine)

- [ ] **Step 1: Write failing tests** in `tests/logic.test.js`:
  - `doorSummary([])` deep-equals `{count:0,inRate:null,avgQueue:null,latestMinutesAgo:null}`.
  - `doorSummary([{outcome:'in',queueMin:30,minutesAgo:10},{outcome:'out',queueMin:50,minutesAgo:40}])` → `{count:2,inRate:0.5,avgQueue:40,latestMinutesAgo:10}`.
  - `recommend({ageRange:[18,99],genres:[],scene:'any',budget:'high',strictDoorOk:true}, CLUBS).length === CLUBS.length`, sorted descending.
  - A techno fan with `scene:'queer-led'` ranks a queer-led techno club above a mixed house club (fixture clubs inline).
  - `distanceKm(52.52,13.405,52.52,13.405) === 0`; Berlin Hbf → Berghain is about 4 km (between 3 and 6).
  - Every club in `CLUBS` has a valid scene label, `crowdAge[1]-crowdAge[0]` between 7 and 10, and `door` 1-5.
- [ ] **Step 2:** `node --test tests/` → FAIL (modules missing).
- [ ] **Step 3:** Implement `js/data.js` and `js/logic.js` as per Interfaces.
- [ ] **Step 4:** `node --test tests/` → all PASS.
- [ ] **Step 5:** Commit `feat: sample Berlin club data and recommendation logic`.

### Task 2: Store, app shell and sign-up questionnaire

**Files:**
- Create: `js/store.js`, `tests/store.test.js`, `index.html`, `css/style.css`, `js/app.js`

**Interfaces:**
- Consumes: `GENRES` from Task 1.
- Produces, `js/store.js`: `createStore(storage) -> { get(key, fallback), set(key, value) }`, falling back to an in-memory Map when `storage` is missing or throws. Default export `store = createStore(globalThis.localStorage)`. Keys: `prefs`, `favs` (`{clubs:string[], promoters:string[]}`), `myReports`.
- Produces, `js/app.js`: hash router `#welcome`, `#onboarding`, `#foryou`, `#tonight`, `#map`, `#club-<id>`, `#favs`, `#profile`, with a bottom tab bar (For you, Tonight, Map, Favourites). No `prefs` set → redirect to `#welcome`.

- [ ] **Step 1:** Failing test: `createStore` with a storage whose `getItem`/`setItem` throw still round-trips `set('a',1)` / `get('a')===1`; `get('missing','x')==='x'`.
- [ ] **Step 2:** `node --test tests/` → FAIL.
- [ ] **Step 3:** Implement the store; build the shell and a 6-step questionnaire (name + age range, genres multi-select, scene, budget, nights out, strict door ok) with a progress bar and back button. Finish saves `prefs` and goes to `#foryou`. `#profile` lets you redo it.
- [ ] **Step 4:** Tests pass; serve locally, complete the questionnaire at 375px width, reload, confirm you land on `#foryou`.
- [ ] **Step 5:** Commit `feat: app shell and sign-up questionnaire`.

### Task 3: For you, Tonight, club page, door reports, favourites

**Files:**
- Modify: `js/app.js`, `css/style.css`

**Interfaces:**
- Consumes: `CLUBS`, `PROMOTERS`, `recommend`, `doorSummary`, `store`.

- [ ] **Step 1:** `#foryou`: top matches with a score badge ("92% match") and one reason line (e.g. "Techno · queer-led · your age group").
- [ ] **Step 2:** `#tonight`: every club with a filter row (genre, scene, max entry price), and a card showing event title, DJs, entry price, door strictness, crowd age, scene tag.
- [ ] **Step 3:** `#club-<id>`: line-up, promoter (with follow button), dress code, price table (entry, beer, longdrink, table if present), door block using `doorSummary` ("Got in 7 of 9 · queue ~40 min · latest 12 min ago", or "No reports yet tonight"), "Report the door" form (got in / turned away + queue) saved to `myReports` and merged into the summary, a Buy ticket button (`ticketUrl`, or "Door only, no presale"), and "Show on map". An unknown id shows "Club not found" and a back link.
- [ ] **Step 4:** Favourites: heart on clubs and promoters, `#favs` lists both. Following triggers a demo in-app notification toast ("You'll get a notification when X announces an event"), and a "Simulate notification" button on `#favs` shows a sample one.
- [ ] **Step 5:** Manual check of each Review Focus item 3 and 5; `node --test tests/` still passes. Commit `feat: club listings, detail, door reports and favourites`.

### Task 4: Live map

**Files:**
- Create: `js/map.js`; Modify: `index.html` (Leaflet CSS/JS from `https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/`), `js/app.js`

**Interfaces:**
- Produces: `renderMap(el, clubs, { focusId }) -> void`; pins coloured by scene, popup with name, tonight's DJ and a link to `#club-<id>`; "Locate me" uses `navigator.geolocation.watchPosition` and shows a blue dot plus distance in each popup. Denied → "Location off" note, pins still shown. Leaflet failing to load → message "Map couldn't load, check your connection".

- [ ] **Step 1:** Implement; centre on Berlin (52.507, 13.42) at zoom 12.
- [ ] **Step 2:** Manual check: pins show, popup links work, location allowed and denied both behave.
- [ ] **Step 3:** Commit `feat: live club map with your location`.

### Task 5: Business plan, README, handoff; publish

**Files:**
- Create: `docs/PLAN.md`, `README.md`, `HANDOFF.md`

- [ ] **Step 1:** `docs/PLAN.md` covering: problem, target users, solution, features (MVP vs later), competition table (Resident Advisor, Shotgun, DICE, Instagram/Telegram, Google Maps) and differentiation, data strategy (manual seed → promoter portal → crowd reports), door-score approach and risks, privacy note on scene data, revenue model, beta roadmap (6-10 weeks), needed services/APIs with costs, next steps, open questions.
- [ ] **Step 2:** `README.md` (what it is, live link, run locally, run tests, demo-data disclaimer); `HANDOFF.md` (current state, file map, how to add a club, what's next, how to continue with Claude Code).
- [ ] **Step 3:** Commit; `gh repo create nachtplan --public --source . --push`; enable Pages from `main` root via `gh api repos/{owner}/nachtplan/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'`.
- [ ] **Step 4:** Poll until `curl -sI https://<owner>.github.io/nachtplan/` returns 200; report the URL.
