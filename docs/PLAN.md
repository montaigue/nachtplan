# Nachtplan: startup plan

*Class project · version 1 · November 2026*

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
3. **Tonight:** every club with DJ, genre, entry price, door strictness, crowd age and scene; filter by music, crowd and price.
4. **Club page:** line-up, promoter, dress code, entry, drink and table prices, **live door reports**, a **Report the door** button, and **Buy ticket**.
5. **Live map:** every club as a pin coloured by scene, plus your own location and the nearest club.
6. **Favourites:** follow clubs and promoters and get notified when they announce events.

**How the door works (our core idea):** the app shows a door-strictness level (1–5) plus **live crowd reports**: "Got in 7 of 9 · queue ~40 min · latest 12 min ago". A percentage is only shown together with the number of reports behind it. We deliberately don't invent a precise "62% chance": with no real data it would be wrong, and it would turn clubs against us.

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
1. **Beta:** our team enters 30–50 clubs and the next 4 weekends by hand from public listings.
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
| 0 (now) | Clickable prototype with demo data (this repo) |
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
| Music previews (optional) | SoundCloud / Spotify API | Free |
| Analytics | PostHog or Plausible (GDPR-friendly) | Free tier |
| App stores | Apple Developer / Google Play | 99 €/year / 25 $ once |

## 11. Before a public launch (postponed for the class project)
Impressum, privacy policy (Datenschutzerklärung), consent for location and notifications, terms of use, and GDPR handling of sensitive data.

## 12. Open questions for the team
1. Do we start with techno clubs only, or include commercial clubs with tables from day one?
2. What reward makes people file door reports?
3. Which 5 clubs or promoters could be launch partners?
4. App name: Nachtplan, or something easier for tourists?
