# Nachtplan: startup plan

*Class project · version 2 · 30 November 2026*

## 1. One-liner
Nachtplan tells you what tonight at every Berlin club will actually be like (who's playing, how the door is right now, what it costs, who'll be there) before you leave the house.

## 2. The problem
Berlin has 150+ clubs and thousands of events a month, but deciding where to go is guesswork:
- **Line-ups** are spread across Resident Advisor, club websites and Instagram.
- **The door** is the biggest unknown. People queue for an hour at a strict door and get turned away, and the only "data" is word of mouth and Telegram groups.
- **Practical details** (entry price, drink prices, dress code, crowd age, whether a party is queer-led) are almost never in one place.
- **Newcomers and tourists** don't know the unwritten rules at all.

## 3. Who it's for
| Segment | Their moment | What they need most |
|---|---|---|
| **Locals, 20–35** | "Three parties tonight, which one?" | Line-up, door right now, price, friends' favourites |
| **Newcomers & students** | "Where do people like me go?" | Crowd age, scene, dress code, budget |
| **Tourists** | "I have one weekend in Berlin" | Door odds, what to wear, map, tickets |
| **Queer community** | "Is this space for us tonight?" | Clear queer-led / queer-friendly labels set by promoters |

Our first users are **locals and newcomers aged 20–35**. They go out most often and file the most door reports, which feeds the data for everyone else.

## 4. The product
**In the prototype (clickable today):**
1. **Sign-up questionnaire** (30 seconds): age, music, scene, budget, nights out, attitude to strict doors.
2. **For you:** clubs ranked by match % with the reasons ("Techno · Queer-led · Your age group").
3. **Tonight:** every club with its next event, genre, entry price, door strictness, crowd age and scene; filter by music, crowd and price.
4. **Club page:** the **real line-up for the whole week** (read from each club's own website, with a link to the source), every artist linked to a **Spotify search**, promoter, dress code, entry, drink and table prices, the **door strictness level (1–5)**, and **tickets**. Live queue and door reports are shown as an **upcoming feature**: we have no real reports yet, so the prototype doesn't show made-up ones.
5. **Live map:** every club as a pin coloured by scene, plus your own location and the nearest club.
6. **Favourites:** follow clubs and promoters and get notified when they announce events.

**How the door works (our core idea):** the app shows a door-strictness level (1–5), and from the beta on adds **live crowd reports**: "Got in 7 of 9 · queue ~40 min · latest 12 min ago". A percentage is only shown together with the number of reports behind it. We deliberately don't invent a precise "62% chance": with no real data it would be wrong, and it would turn clubs against us.

## 5. Competition
| Competitor | What they do well | What they miss |
|---|---|---|
| **Resident Advisor** | Biggest listings, line-ups, tickets; you can follow clubs, artists and promoters | Nothing on the door, queue, drink prices, crowd age or dress code; global, not Berlin-deep |
| **Shotgun, DICE** | Ticketing, curated discovery, follow features | Only events they sell; no door or venue reality |
| **Instagram / Telegram groups** | Fast, real-time door gossip | Unstructured, hard to search, insider-only |
| **Google Maps** | "What's near me" | Nothing about tonight's party |

**How we stand out:** RA tells you *what's on*. Nachtplan tells you *what tonight will be like*. Our edge is **Berlin depth plus live crowd information** (door, queue, prices, crowd, scene) on one map, matched to you. Favourites and tickets are the basics every competitor has; the door data is what nobody else has.

## 6. Where the data comes from
This is the hardest part of the business, so we plan it in stages:
1. **Beta:** our team enters 30–50 clubs and the next 4 weekends by hand from the clubs' own websites. **Started:** the prototype has real line-ups for 20 clubs for 30 Nov – 6 Dec 2026. Seven clubs from the first list (Sisyphos, ://about blank, RSO, Club der Visionäre, Felix, Oxi, SchwuZ) were swapped out because their websites had no line-up we could read.
2. **Promoter portal:** a free self-service tool where clubs and promoters post line-ups, prices and dress codes. In return they get free promotion and follower notifications.
3. **Crowd reports:** users report door outcomes, queue length and prices. Rewards (badges, early ticket access) encourage reporting. Reports expire after 6 hours.
4. **Partnerships:** ticketing and listing partners (Shotgun, DICE, Resident Advisor) through partner or affiliate deals for events and ticket links. Public event APIs are limited: Eventbrite, for example, only lets you read events you organise yourself.

We **won't** copy Resident Advisor's data automatically. It breaks their terms and makes us dependent on a competitor.

## 7. Risks and how we handle them
| Risk | Mitigation |
|---|---|
| Clubs dislike door data | Door level is the club's own stated policy (or our curated estimate until they claim their page), shown next to raw crowd reports; never rank clubs by rejection rate |
| Door reports reflect bias (age, looks, origin) | No personal data in reports, no "type of person who gets in" features |
| Fake or spam reports | Location check near the club, rate limits, trust score per user |
| Sensitive data (sexual orientation via queer favourites) | Favourites stored on the phone by default; explicit consent before syncing; GDPR "special category" handling before launch |
| Data goes stale | Promoter portal plus report expiry; "last updated" on every figure |
| Cold start (no reports) | Seed with our own team on launch weekends; partner with 5 friendly clubs |

## 8. How we make money
1. **Ticket affiliate fees:** a cut of every ticket bought through the app (typical affiliate rates are a few percent).
2. **Promoter Pro:** featured placement and audience insights for promoters (monthly subscription).
3. **Table bookings:** a booking fee for commercial clubs with table service (later phase).
4. **Nachtplan+ (later):** extras for users, such as an early-warning queue alert or a friends' map.

No selling of personal data, ever. Trust is the product.

## 9. Beta roadmap (about 6–10 weeks)
| Weeks | Milestone |
|---|---|
| 0 (now) | Clickable prototype (this repo): real line-ups for 20 clubs with Spotify search links; prices, door levels and reports are still demo data |
| 1–2 | Interview 20 target users; refine questionnaire and screens |
| 2–4 | Real back end (Supabase): accounts, events, reports; data for 30–50 clubs |
| 4–6 | Promoter portal v1; real push notifications; reports with location check |
| 6–8 | Closed beta: 50–100 Berlin nightlife regulars on the installable web app |
| 8–10 | Measure and fix; decide whether to wrap it as a native app (e.g. React Native/Expo) for App Store / Google Play |

**Beta success metrics:** 40%+ of testers use it on two weekends in a row; 1+ door report per club per weekend night; at least 5 promoters posting their own events.

## 10. Services and APIs needed
| Need | Service | Cost (approx.) |
|---|---|---|
| Map and tiles | Mapbox, or MapLibre with OpenStreetMap data from a tile host (MapTiler, Stadia, Protomaps). OSM's own tile servers aren't for production apps | Free tiers to start |
| User location | Phone's built-in GPS | Free |
| Database, accounts, back end | Supabase (or Firebase) | Free tier, then ~25 $/month |
| Push notifications | Web Push for the installable web app; Firebase Cloud Messaging / Apple push once we ship native apps | Free |
| Events and tickets | Promoter portal (our own) plus Shotgun / DICE / RA partner deals | Free / revenue share |
| Venue details (optional) | Google Places API | Pay per use |
| Music previews | **Now:** a Spotify search link per artist (no key, no server). **Later:** Spotify Web API through our back end, with artists matched by promoters | Free |
| Email (alerts, verification) | Supabase Auth magic links or Firebase Auth; a transactional sender (e.g. Postmark, Resend) for alerts | Free tier, then pay per email |
| Analytics | PostHog or Plausible (GDPR-friendly) | Free tier |
| App stores | Apple Developer / Google Play | 99 €/year / 25 $ once |

## 11. Before a public launch (postponed for the class project)
Impressum, privacy policy (Datenschutzerklärung), consent for location and notifications, terms of use, and GDPR handling of sensitive data.

## 12. Open questions for the team
1. Do we start with techno clubs only, or include commercial clubs with tables from day one?
2. What reward makes people file door reports?
3. Which 5 clubs or promoters could be launch partners?
4. App name: Nachtplan, or something easier for tourists?


## 13. Implementation plan

What we build, in what order, who does it and how we know it worked. Times are our own estimates
for a student team of 3–4; costs are list prices of the free and starter tiers named in section 10.

### Phase 0 · Prototype for the class (now → Wed 2 Dec 2026)
| What | Status | Detail |
|---|---|---|
| Real line-ups | Done | 20 clubs, 30 Nov – 6 Dec, each event linked to the club page it came from. Clubs without a readable line-up were replaced, not filled in. |
| Spotify links | Done | Each artist links to a Spotify search; "b2b" pairs get one link per artist. Karaoke hosts, talks and theatre get none. |
| Whole-week view | Next, ~4–5 h | Day picker (Tonight · Tue 1 · … · Sun 6) on Tonight, For you and the map. See `docs/superpowers/plans/2026-11-30-week-view.md`. |
| "Turned away?" alternatives | Done | On each club page, for the club's next club night: among the 10 nearest clubs with an easier door, the closest club night that same night and the best match for the vibe (shared genres, start time, then the user's answers). Only club nights are suggested, never concerts, karaoke, quizzes or film nights; every event is tagged with its kind. Uses demo door levels, our own genre labels and approximate locations. |
| Demo labels | Done | Line-ups are marked real. Prices, door level, crowd age and promoters stay marked as demo. Door and queue reports are hidden behind an "Upcoming feature" note until real reports exist. |

**Limit to say out loud in the presentation:** the line-ups stop on Sun 6 Dec, and refreshing
them is manual. That is exactly the problem phases 1 and 2 solve.

### Phase 1 · Weekly data routine (weeks 1–2)
The beta lives or dies on fresh line-ups, so we make the manual work a fixed routine before any code.
1. **Club list:** 30–50 clubs in a shared sheet: name, address, website, program page, how the
   page shows the program (plain page, JavaScript, Instagram only) and a contact at the club.
2. **Monday refresh:** one person per 10 clubs copies the coming week from each club's own site
   (date, title, start, artists, floors, ticket link, source URL). Rules: never Resident Advisor;
   nothing published means no line-up; never fill one in.
3. **Check:** a second person spot-checks 5 events against the source. `npm test` already
   rejects events without a source, a bad date or an RA source.
4. **Clubs we can't read** (JavaScript-only or Instagram-only programs): ask the club for a
   weekly email or a shared calendar; this is the first promoter-portal conversation.
5. **Measure:** minutes spent per club per week. If the routine takes over ~3 h a week for the
   team, the promoter portal (phase 3) moves earlier.

### Phase 2 · Back end and accounts (weeks 2–4)
| Piece | How | Notes |
|---|---|---|
| Database | Supabase Postgres: `clubs`, `events`, `event_artists`, `artists`, `reports`, `follows` | Events keep `source_url` and `checked_at`, shown in the app as "checked Mon". |
| Admin entry | A simple form (or Supabase table editor) replaces editing `js/data.js` | Same fields as today's `events` objects, so the move is a one-off import. |
| Accounts | Supabase Auth with **email magic links** | Signing in verifies the email, so no separate verification step is needed. |
| Email | **Optional** at sign-up; only asked for when someone turns on alerts | Required email loses sign-ups and is hard to justify under GDPR while alerts don't exist. |
| Reports | Stored server-side, expire after 6 hours, rate-limited per account | Location check near the club comes in phase 3. |

### Phase 3 · Promoter portal and alerts (weeks 4–6)
1. **Claim your club:** a promoter verifies by email from the club's own domain, then edits
   line-ups, prices, dress code and scene label.
2. **Post an event:** form with artists picked from our `artists` table (one artist entry is
   linked everywhere they play).
3. **Follower alerts:** when a followed club or promoter posts, followers get a web push and,
   if they opted in, an email (Postmark or Resend).
4. **Launch partners:** 5 friendly clubs (open question 3) post their own events for the beta.

### Phase 4 · Spotify integration (weeks 6–8)
| Step | Detail |
|---|---|
| Why not now | The Spotify Web API needs a secret key that a static site can't hide, and search by name gives wrong matches for small DJs. |
| Artist matching | Promoters (or our team) attach the right Spotify artist link to each `artists` row once; the app uses that instead of a name search. |
| What users see | Artist photo, "Listen on Spotify" to the exact artist, and a 30-second preview where Spotify offers one. |
| Server call | A Supabase Edge Function fetches artist data with our key and caches it for a day, so the key never reaches the phone. |
| Fallback | Artists with no match keep today's search link. |
| Check first | Read Spotify's current developer terms and quota rules before building; they decide what we may show and cache. |

### Phase 5 · Closed beta and decision (weeks 8–10)
- 50–100 Berlin regulars on the installable web app.
- Watch the beta success metrics in section 9, plus: share of events with a source checked in the
  last 7 days (target 100%), share of artists with a confirmed Spotify match, and the number of
  clubs posting their own line-ups.
- Decide: native app (React Native/Expo) or stay a web app; which paid offer from section 8 to test first.

### Who does what
| Role | Owns |
|---|---|
| Data lead | Club list, Monday refresh, spot checks, club contacts |
| Builder | Back end, app screens, tests, deploys |
| Partnerships | Promoter conversations, launch partners, ticket affiliate deals |
| Research | User interviews (5 classmates now, 20 users in weeks 1–2), questionnaire changes |

### Decided against for now
- **Full drink menus:** a lot of data to keep current for little help in choosing a night; the
  price table (entry, beer, longdrink, table) covers the decision.
- **Scraping or copying from Resident Advisor:** against their terms and makes us depend on a competitor.
