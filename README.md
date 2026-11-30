# Nachtplan

**Know what tonight in Berlin will be like before you leave the house.**

A clickable prototype of a Berlin nightlife app, made as a class startup project. It covers line-ups, door strictness (live queue reports are an upcoming feature), entry, drink and table prices, dress code, crowd age, queer-led or mixed scene, a live map, favourites with notifications, and ticket links.

> ⚠️ **Partly demo data.** Club names, locations (approximate) and **line-ups are real**: each event was read from the club's own website on 30 Nov 2026 and links back to its source. Artist names link to a Spotify search. Promoters, prices, door levels and crowd age are **invented** for the prototype. Live queue and door reports are not shown: the club page marks them as an upcoming feature until there is real data.

- **Live prototype:** https://montaigue.github.io/nachtplan/
- **Startup plan:** [docs/PLAN.md](docs/PLAN.md)
- **For teammates continuing the work:** [HANDOFF.md](HANDOFF.md)

## Run it on your computer
ES modules don't load from a double-clicked file, so start a tiny local server:

```bash
cd nachtplan
python3 -m http.server 8000
# open http://localhost:8000
```

## Run the tests
Requires Node 18 or newer (no packages to install):

```bash
npm test          # same as: node --test
```

## What's inside
| Path | What it is |
|---|---|
| `index.html` | The page shell: top bar, tab bar, script tags |
| `css/style.css` | All styles (colour tokens at the top) |
| `js/data.js` | **The sample clubs, events and promoters: edit this to change content** |
| `js/logic.js` | Matching score, door-report summary, distances (pure functions, tested) |
| `js/store.js` | Saves answers, favourites and reports on the device |
| `js/app.js` | Every screen and the router |
| `js/map.js` | The Leaflet map |
| `tests/` | Automated tests (`node --test`) |
| `docs/PLAN.md` | The startup plan for the class |
| `docs/superpowers/` | Design and build plan used to make the prototype |
