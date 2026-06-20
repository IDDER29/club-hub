# PRD — Club Hub

**Status:** Draft · **Owner:** idderaitelmouden · **Last updated:** 2026-06-20
**Author note:** This PRD is reverse-engineered from the existing UI prototype (7 static pages) plus product reasoning. Sections marked 🔶 are assumptions to confirm; ❓ are open questions. Nothing here is built yet — the current app is a high-fidelity static front end with no backend or data layer.

---

## 1. Problem

University language-exchange clubs run on group chats, spreadsheets, and Instagram stories. The result: students miss sessions, nobody knows what topic is next, event RSVPs are uncountable, and a handful of organizers burn out doing everything manually. There is no single place where a member can see *what's happening, sign up, and have a say* — and no place where an organizer can run the club without copy-pasting across five tools.

Club Hub is that single place: a public site members live in, plus an admin portal organizers run the club from.

## 2. Goals & Non-Goals

**Goals**
- A member can discover and RSVP to a session/event in under 60 seconds, no account friction beyond a single sign-in.
- An organizer can create an event and open a poll without touching a spreadsheet.
- Polls and RSVPs produce *real counts* the club can act on (the current UI shows fake numbers).
- One source of truth for sessions, events, members, and polls.

**Non-Goals (this version)**
- Native mobile apps (responsive web only).
- Real-time chat / messaging between members.
- Payments, paid memberships, or ticketing.
- Multi-club / multi-tenant org management — **one club** for now. 🔶
- AI features (the old Gemini key wiring is dead and out of scope).

## 3. Target Users

| Persona | Needs | Primary surface |
|---|---|---|
| **Member** ("Maya", student learner) | See upcoming sessions/events, RSVP, vote on next topics, feel part of a community | Public site (`/`, `/hub`, `/events/[id]`) |
| **Organizer / Admin** ("Sam", club lead) | Create & manage events, run polls, see who's coming, track engagement | Admin portal (`/admin/*`) |
| **Prospective member** (visitor) | Understand what the club is, then join | Landing + About |

🔶 Assumption: members are university students authenticating with a school or Google account. ❓ Is membership open to anyone, or gated to a specific institution/email domain?

## 4. Success Metrics

**Primary**
- **Activation:** % of visitors who join the club (sign in) — target a meaningful lift over the current zero (no auth exists).
- **RSVP conversion:** % of event page views that result in an RSVP.
- **Poll participation:** % of active members who vote in an open poll.

**Counter-metrics (guardrails)**
- RSVP no-show rate doesn't climb (a frictionless RSVP that nobody honors is a vanity metric).
- Organizer time-to-create-event stays low (don't trade member polish for admin pain).

❓ What numeric targets matter to you, and over what window (weekly active members? per-semester)?

## 5. Scope & Prioritization

### P0 — Without these, there is no product
1. **Accounts & membership** — sign in, "Join Club" actually creates a member record.
2. **Events/Sessions data model + persistence** — replace hardcoded content with real records.
3. **RSVP** — a member can RSVP to an event; counts are real and visible to admins.
4. **Polls** — members vote once per open poll; results are real; admins create/close polls.
5. **Admin auth & gating** — `/admin/*` is restricted to organizers, not publicly reachable.

### P1 — Strongly wanted, fast-follow
6. **Admin: create/edit/delete events** (the Create Event screen, wired to persistence).
7. **Admin dashboard with real stats** (members, upcoming events, recent activity).
8. **Member event history / "my RSVPs."**

### P2 — Later
9. Email/notification reminders for RSVP'd events.
10. Dark mode toggle (styles already exist but are dormant — see CLAUDE.md).
11. Roles beyond member/admin (e.g. session hosts).
12. Search across events and members (the admin search bar is currently decorative).

> Discipline check: if items 6–8 start sliding into P0, challenge it. P0 is "the club can run a single event end-to-end with real members." Everything else waits.

## 6. Feature Specifications

### 6.1 Membership & Auth (P0)
**User story:** As a visitor, I want to join the club with one sign-in so I can RSVP and vote.

**Acceptance criteria**
- **Given** a signed-out visitor on any public page, **when** they click "Join Club" / "Sign in", **then** they authenticate via the chosen provider and return to the page they were on.
- **Given** a first-time sign-in, **when** auth succeeds, **then** a member record is created (name, email, joined date).
- **Given** a signed-in member, **when** they revisit, **then** the nav reflects their signed-in state.
- **Given** a non-admin member, **when** they navigate to `/admin/*`, **then** they are redirected away (not shown the portal).

❓ Auth provider: Google, school SSO, or email magic-link? This is the biggest single open decision.

### 6.2 Events & Sessions (P0)
**User story:** As a member, I want to browse real upcoming events and open one for details.

**Acceptance criteria**
- **Given** events exist, **when** a member visits `/hub` or the events list, **then** they see real upcoming events ordered by date.
- **Given** an event id, **when** a member opens `/events/[id]`, **then** the page shows that specific event's real data (the route currently ignores the id).
- **Given** no upcoming events, **when** a member visits the list, **then** they see an empty state, not fake cards.

### 6.3 RSVP (P0)
**User story:** As a member, I want to RSVP so the organizer knows I'm coming and I can find it later.

**Acceptance criteria**
- **Given** a signed-in member on an event, **when** they click RSVP, **then** their attendance is recorded and the button reflects "Going."
- **Given** a member who already RSVP'd, **when** they click again, **then** they can cancel (toggle), and the count decrements.
- **Given** a signed-out visitor, **when** they click RSVP, **then** they are prompted to sign in first, and the RSVP completes after.
- **Given** an organizer, **when** they view an event in admin, **then** they see the real attendee count and list.

### 6.4 Polls (P0)
**User story:** As a member, I want to vote on the next session topic so the club reflects what we want.

**Acceptance criteria**
- **Given** an open poll, **when** a signed-in member selects an option, **then** their vote is recorded and live results (counts/percentages) are shown.
- **Given** a member who already voted, **when** they revisit, **then** they see their choice and the current results, and cannot double-vote.
- **Given** an organizer, **when** they create a poll with N options and a close date, **then** it appears for members; **when** they close it, **then** voting stops and the winner is displayed.

### 6.5 Admin Portal (P0 gating, P1 management)
**User story:** As an organizer, I want to manage the club from one portal.

**Acceptance criteria**
- **Given** an organizer, **when** they open `/admin/create-event` and submit a valid event, **then** it persists and appears publicly.
- **Given** invalid input (missing title/date), **when** they submit, **then** they see inline validation and nothing is created.
- **Given** the dashboard, **when** it loads, **then** stat tiles show real numbers (member count, upcoming events, open polls), not placeholders.

## 7. Current State → Gap

The front end already exists and is polished (Next.js App Router, build-time Tailwind, public + admin shells). **Everything below the UI is missing:**
- No database / persistence — all content is hardcoded JSX.
- No authentication or member concept.
- No API / server actions; pages are static Server Components.
- Admin portal is publicly reachable and its actions are inert.

So this PRD is ~90% backend + data-layer + auth work, ~10% wiring existing screens to real data.

## 8. Open Questions (must resolve before build)
1. ❓ **Auth provider** — Google / school SSO / magic-link? (Blocks 6.1, gates everything.)
2. ❓ **Persistence choice** — hosted DB (e.g. Postgres) vs. a backend-as-a-service. Affects every P0 item. 🔶 Default leaning: a managed Postgres + a thin server layer, deployed on Vercel.
3. ❓ **Single club vs. multi-club** — confirm single-club assumption.
4. ❓ **Membership gating** — open to all, or restricted to an email domain?
5. ❓ **Who are the first admins** and how is the admin role granted?

## 9. Suggested Phasing (not a commitment)
- **Phase 1 (MVP):** Auth + member record + events data model + event list/detail wired to real data. (Proves the spine.)
- **Phase 2:** RSVP + admin create/edit event + real dashboard counts.
- **Phase 3:** Polls end-to-end (create, vote, close).
- **Phase 4 (P2):** Reminders, dark-mode toggle, search.

---

### Appendix — Existing surfaces this PRD maps onto
`/` landing · `/hub` sessions · `/events/[id]` detail · `/about` · `/admin/dashboard` · `/admin/create-event` · `/admin/polls`. All exist as static screens today; this PRD defines making them real.
