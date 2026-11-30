# Handoff: how to continue Nachtplan

*Last updated 2026-11-25. Presentation due Wednesday 2026-12-02.*

## Where things stand
- ✅ Clickable prototype is live at https://montaigue.github.io/nachtplan/ (GitHub Pages, auto-updates from `main`).
- ✅ Startup plan written: `docs/PLAN.md`.
- ✅ 12 automated tests pass (`npm test`).
- ⏳ Not done: real back end, real push notifications, real data, legal pages (deliberately postponed).

## Get set up (5 minutes)
1. Ask the repo owner to add you as a collaborator (GitHub → repo → Settings → Collaborators), or fork the repo.
2. `git clone https://github.com/montaigue/nachtplan.git && cd nachtplan`
3. `python3 -m http.server 8000`, then open http://localhost:8000
4. Change something, refresh the browser, run `npm test`, then commit and push. The live site updates in about a minute.

## Common changes
| I want to… | Edit |
|---|---|
| Add or change a club | `js/data.js`: copy a club object, give it a unique `id`, and make `promoterId` match a promoter. Run `npm test`. It checks the crowd-age span (7–10 years), door level (1–5) and scene label |
| Update line-ups | `events` in `js/data.js`. Read each club's own website (never Resident Advisor), copy date, title, start and artists exactly, set `source` to the page, and bump `LINEUPS_CHECKED`. Leave `events: []` when nothing is published; never invent a line-up |
| Add a promoter | `PROMOTERS` in `js/data.js` |
| Add a music genre | `GENRES` in `js/data.js` (it appears in the questionnaire and filters automatically) |
| Change a questionnaire question | `STEPS` in `js/app.js` |
| Change how "For you" ranks clubs | `scoreClub` in `js/logic.js` (weights: genre 35, age 15, scene 20, budget 20, door 10) and its tests in `tests/logic.test.js` |
| Change colours or fonts | Tokens at the top of `css/style.css` |
| Change the plan | `docs/PLAN.md` |

## Important rules we agreed
- Every invented figure stays under a visible **Demo data** label. Line-ups are real and must stay real.
- The door is shown as strictness 1–5 only. Live queue and door reports stay an "Upcoming feature" until real reports exist (the sample `reports` in `js/data.js` are not shown). When they come, a percentage only appears with "based on N reports". No made-up "chance of getting in".
- Scene labels are exactly `queer-led`, `queer-friendly`, `mixed`, chosen by the promoter.
- Don't copy Resident Advisor's data automatically (it breaks their terms).

## Ideas for next steps (before Wednesday)
1. Check that each club in `js/data.js` is still open (venues change often).
2. Add 2–3 screenshots or a short screen recording to the presentation.
3. Run the questionnaire with 5 classmates and note what confused them.
4. Optional: a "promoter view" mock screen showing how a club posts its own event.

## Continuing with Claude Code
Open a terminal in the repo and run `claude`. A good first message:
> Read HANDOFF.md, README.md and docs/PLAN.md, run `npm test`, then help me with: …

The original design and build plan are in `docs/superpowers/` if you need the reasoning behind decisions.
