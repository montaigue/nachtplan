# Nachtplan: clickable prototype (design)

Approved by the owner on 2026-11-25. Small-project design.

## Intent
A class "startup" project due Wednesday 2026-12-02. It needs a clear business plan and a clickable app that shows the product idea: a Berlin nightlife app that tells you what tonight at each club will actually be like. It does not need to go live.

## Goals
- A clickable web app that runs from a link on a phone (GitHub Pages).
- A sign-up questionnaire that captures user preferences and drives personalised "For you" club recommendations.
- Tonight list, live map with the user's location, club detail pages, favourites with a demo notification, door crowd reports, and ticket links.
- A plan document for the class presentation.
- A public GitHub repo with a handoff doc so friends can continue the work.

## Non-goals
- Real data, a back end, accounts, real push notifications, payments.
- Legal compliance (Impressum, GDPR texts): explicitly postponed by the owner.
- App Store release.

## Anti-goals
- Data that looks real: every invented figure sits under a visible "Demo data" label.
- A fake-precise "% chance of getting in". The door is shown as strictness plus crowd reports ("got in / turned away", queue, time). A percentage appears only as "based on N reports".

## Constraints
- Must be easy for non-expert friends to edit: plain HTML/CSS/JS, no build step.
- Must work at phone width.
- Map: Leaflet with OpenStreetMap tiles, loaded from a CDN; location through the browser's geolocation.
- Preferences and favourites stored in localStorage, since there's no back end.

## Approaches
1. **Static HTML/CSS/JS + Leaflet on GitHub Pages (chosen).** No build, friends can edit any file, free hosting from a public repo.
2. React + Vite: more structured, but it needs a build step and Node knowledge, which slows friends down.
3. Expo / React Native: closest to a real app, but too much setup for one week and harder to demo from a link.

The owner accepted the recommendation to use option 1.

## Decided by the owner
- Public repo `nachtplan`, hosted on GitHub Pages.
- Scene labels: queer-led / queer-friendly / mixed, chosen by the promoter.
- Door information comes from crowd reports, not a made-up percentage.
- Tables and the door score stay out of the real MVP but appear in the plan's roadmap. The prototype shows table prices where a club has them.
- Questionnaire at sign-up: age range, music styles, scene preference, budget, nights out, how much a strict door matters.

## Left to the builder
- Visual design, the exact screens, and the copy.
- The sample dataset: about 20 real Berlin clubs with approximate coordinates; invented line-ups, prices and reports.
- How recommendations are scored.
