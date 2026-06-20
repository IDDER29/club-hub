# Club Hub — Platform Vision

**Status:** Draft v1 · **Last updated:** 2026-06-20
**Reading order:** Vision (this doc) → [PRD](./PRD.md) → [Implementation Plans](./plans/README.md)

---

## 1. One-liner

**Club Hub is the home base for a language-exchange club — the one place members live in to show up, take part, and belong, and the one place organizers run the whole club from.**

## 2. Mission

Make it effortless to *belong to and run* a language club, so the energy goes into conversation and community — not into chasing RSVPs across group chats and spreadsheets.

## 3. Vision (3-year)

Every language club at a campus runs on Club Hub: members discover sessions, RSVP in a tap, vote on what's next, and feel part of something; organizers spin up events and polls in seconds and see real engagement. The club's pulse — who's coming, what people want, what's working — is visible at a glance instead of scattered and unknowable.

## 4. The problem we're solving

Language clubs run on a patchwork of WhatsApp/Discord threads, Instagram stories, and a shared spreadsheet. The predictable failure modes:

- **Members miss out.** No single source of "what's happening next." Announcements scroll away.
- **RSVPs are uncountable.** Reactions in a chat aren't a headcount; organizers guess.
- **No real voice.** "What topic next?" lives in a story poll that vanishes in 24h and isn't tied to anything.
- **Organizer burnout.** A couple of people manually copy-paste across five tools and hold it all in their heads.

The result is lower turnout, weaker community, and clubs that fade when their one organizer graduates.

## 5. Why now

The front end already exists and is genuinely good — a polished Next.js app with public + admin surfaces. What's missing is the *spine*: identity, data, and the loops that turn screens into a product. With a managed backend (Supabase) that spine is now days of work, not months. The gap between "beautiful prototype" and "real platform" has never been smaller.

## 6. Who it's for

| Audience | What they come for | What "great" feels like |
|---|---|---|
| **Members** (students learning a language) | See what's on, sign up, have a say, feel they belong | "I opened the app, saw Thursday's session, tapped Going, voted for the next topic — 20 seconds, done." |
| **Organizers / admins** (club leads) | Run the club without manual overhead | "I created the event and opened a poll between classes, and I can actually see who's coming." |
| **Prospective members** (visitors) | Understand the club, then join | "The landing page sold me; one Google sign-in and I'm in." |

## 7. Product principles

1. **Members first, friction last.** Browsing is open to everyone; sign-in is asked for only at the moment of commitment (RSVP/vote), via one Google tap — and intent survives the round-trip.
2. **Real numbers, never fake.** Every count (RSVPs, votes, members) is truthful and live. No placeholder data shipped to users. *(Today the screens show invented numbers — killing that is a core goal.)*
3. **Organizers are users too.** The admin portal is a product, not an afterthought: creating an event or poll should feel as good as attending one.
4. **One source of truth.** Sessions, events, members, and polls live in one model. No spreadsheet shadow-copies.
5. **The design bar is already set.** The existing visual language (warm palette, motion, Material Symbols, dark-ready styling) is an asset — every new surface matches it.
6. **Trust by construction.** Membership, voting, and admin rights are enforced at the database (Row-Level Security), not just hidden in the UI.

## 8. Experience pillars

- **Discover** — a member always knows what's next (landing teasers → `/hub` sessions → event detail).
- **Commit** — RSVP and poll-vote are one tap, instantly reflected, and impossible to double-submit.
- **Voice** — polls let the community steer topics; results are live and consequential.
- **Run** — organizers create events/polls and read the club's real pulse from the dashboard.

## 9. North-star & guardrails

- **North-star metric:** *active participation* — the share of members who RSVP **or** vote in a given week. It captures both halves of the value (showing up + having a say).
- **Supporting metrics:** visitor→member activation; event-view→RSVP conversion; poll participation rate; organizer time-to-create-event.
- **Guardrails (don't win these the wrong way):** RSVP no-show rate must not balloon (frictionless ≠ flaky); organizer effort must stay low (don't trade admin pain for member polish).

## 10. Scope of the first real version (MVP)

**In:** Google sign-in + member identity · real events (list + detail) · RSVP with true counts · polls (vote + live results, admin create/close) · admin gating + create-event + real dashboard stats — all enforced by RLS.

**Explicitly out (for now):** native mobile apps · real-time chat/DMs · payments/ticketing · multi-club/multi-tenant · AI features. These are deferred deliberately, not forgotten (see §12).

## 11. Roadmap horizons

- **Now (MVP / P0):** the spine — auth, data model, RSVP, polls, admin. *"The club can run one event end-to-end with real members."* → see [plans 00–05](./plans/README.md).
- **Next (P1):** member "My RSVPs"/history · admin edit/delete events · richer dashboard activity.
- **Later (P2):** event reminders (email/push) · dark-mode toggle (styling already dormant-ready) · search across events & members.
- **Horizon (post-PRD bets):** multi-club support · session hosts/roles · attendance check-in & streaks · waitlists for capacity-limited events · calendar sync · light analytics for organizers.

## 12. What we're deliberately *not* doing yet — and why

- **Multi-club:** the data model stays single-club to move fast; multi-tenant is an additive migration later, not a rewrite-forcing decision.
- **Chat:** Discord/WhatsApp already own real-time chat; competing there dilutes focus. Club Hub owns *structure* (events, RSVPs, polls), not conversation.
- **Payments:** most campus clubs are free; ticketing adds compliance and support burden with little MVP value.
- **AI:** the prototype's dead Gemini wiring is removed; we'll only add AI where it earns its place (e.g. topic suggestions) once the core loops work.

## 13. What success looks like

Six months in: a club runs entirely on Club Hub. Members open it weekly, RSVP'd attendance matches actual turnout, polls genuinely decide topics, and an organizer can hand the club to a successor by adding their email to the admin allowlist — not by transferring a spreadsheet and a head full of context.

---

### Appendix — how this connects to the build
This vision sits above the [PRD](./PRD.md) (what we're building and why, with acceptance criteria) which sits above the [implementation plans](./plans/README.md) (exactly how, file by file). Decisions locked for the build: **Supabase** (Postgres + Auth + RLS + Storage), **Google OAuth**, **open membership**, **admin email-allowlist**, **single club**, deployed on **Vercel**.
