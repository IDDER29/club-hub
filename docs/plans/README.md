# Club Hub — Implementation Plans

Per-feature implementation plans for turning the Club Hub prototype (polished but static) into a real platform. Each plan was produced by a read-only architect agent grounded in the **actual codebase** and the [PRD](../PRD.md), against a single fixed foundation. **These are plans — no application code has been written.**

**Reading order:** [VISION](../VISION.md) → [PRD](../PRD.md) → this index → individual plans.

## Locked decisions (the contract every plan builds on)

| Decision | Choice |
|---|---|
| Backend / data | **Supabase** — Postgres + Auth + Row-Level Security + Storage |
| Sign-in | **Google OAuth** only |
| Membership | **Open** — any sign-in becomes a member |
| Admin access | **Email allowlist** (`ADMIN_EMAILS` env) |
| Club model | **Single club** (not multi-tenant) |
| Hosting | **Vercel** (web) + Supabase cloud |
| Auth wiring | `@supabase/ssr` (server/browser clients + middleware + `auth/callback`) — *not* the deprecated `auth-helpers` |

## The plans

| # | Plan | Priority | What it delivers |
|---|---|---|---|
| 00 | [Foundation](./00-foundation.md) | **P0 — first** | Supabase project, full SQL schema + RLS, `@supabase/ssr` clients, middleware, Google OAuth, `isAdmin` allowlist, env, conventions |
| 01 | [Membership & Auth](./01-membership-auth.md) | P0 | Google sign-in, profile creation, signed-in nav, `/admin` gating |
| 02 | [Events & Sessions](./02-events.md) | P0 | Real events on `/hub` + `/events/[id]`, ordering, empty states |
| 03 | [RSVP](./03-rsvp.md) | P0 | One-tap RSVP, true counts, toggle/cancel, sign-in-to-RSVP intent, attendee lists |
| 04 | [Polls](./04-polls.md) | P0 | Member voting + live results, one-vote enforcement, admin create/close |
| 05 | [Admin Portal](./05-admin-portal.md) | P0 | `/admin/*` gating, create-event wiring, real dashboard stats, admin-only mutations |
| 06 | [P1/P2 Follow-ups](./06-p1-p2-followups.md) | P1/P2 | My-RSVPs, edit/delete events, richer dashboard, reminders, dark-mode toggle, search |

## Dependency graph

```
              ┌─────────────────────────┐
              │   00 · FOUNDATION        │  schema · RLS · auth clients · middleware
              └─────────────┬───────────┘
                            │ (required by everything)
            ┌───────────────┼───────────────────────────┐
            ▼               ▼                             ▼
   ┌─────────────────┐ ┌──────────────┐         ┌────────────────────┐
   │ 01 Membership   │ │ 02 Events    │         │ 05 Admin Portal    │
   │    & Auth       │ │ (read)       │         │ (gating)           │
   └───────┬─────────┘ └──────┬───────┘         └─────────┬──────────┘
           │                  │                            │
           │  ┌───────────────┴───────────┐    ┌───────────┴───────────┐
           ▼  ▼                            ▼    ▼                       ▼
     ┌───────────────┐              ┌──────────────┐         ┌────────────────────┐
     │ 03 RSVP       │              │ 04 Polls     │         │ 05 create-event +  │
     │ (auth+events) │              │ (auth; admin │         │    dashboard stats │
     └───────┬───────┘              │  mgmt needs  │         │ (events+rsvp+polls │
             │                      │  05 gating)  │         │  aggregates)       │
             └──────────────┬───────┴──────┬───────┘─────────┴────────┬───────────┘
                            ▼              ▼                           ▼
                      ┌──────────────────────────────────────────────────┐
                      │ 06 · P1/P2 follow-ups (each builds on its P0 base) │
                      └──────────────────────────────────────────────────┘
```

## Recommended build sequence

Dependency-ordered so each step is testable end-to-end before the next:

1. **00 Foundation** — provision Supabase, run migrations, wire `@supabase/ssr` + middleware + Google OAuth. *Gate: a user can sign in and a `profiles` row is created.*
2. **01 Membership & Auth** — `UserNav`, sign-in/out, `/admin` redirect for non-admins. *Gate: signed-in state visible; admin gating works.*
3. **02 Events** — events tables wired; `/hub` and `/events/[id]` show real data with empty/404 states. *Gate: a manually-seeded event renders by id.*
4. **05a Admin gating + create-event** — `/admin/*` locked to allowlist; create-event form persists an event that appears publicly. *Gate: an organizer creates an event end-to-end.*
5. **03 RSVP** — RSVP toggle with true counts + sign-in-to-RSVP intent; attendee list in admin. *Gate: counts match reality; no double-RSVP.*
6. **04 Polls** — member voting + live results; admin create/close. *Gate: one-vote-per-member enforced; closing shows winner.*
7. **05b Dashboard stats** — real member/event/poll counts on the dashboard. *Gate: tiles match DB.*
8. **06 P1/P2** — pick up follow-ups by priority.

This sequence maps to the [VISION](../VISION.md) horizons: steps 1–7 are **Now (MVP/P0)**; step 8 is **Next/Later**.

## User-story coverage matrix

Every PRD user story / acceptance criterion is traced to the plan that satisfies it. (Full Given/When/Then mapping lives in each plan's **Acceptance-Criteria Mapping** section.)

| PRD § | User story / acceptance criterion | Plan |
|---|---|---|
| 6.1 | Visitor signs in with one Google tap and returns to where they were | [01](./01-membership-auth.md) |
| 6.1 | First sign-in creates a member/profile record | [01](./01-membership-auth.md) (trigger defined in [00](./00-foundation.md)) |
| 6.1 | Signed-in member sees signed-in nav state | [01](./01-membership-auth.md) |
| 6.1 | Non-admin visiting `/admin/*` is redirected away | [01](./01-membership-auth.md) + [05](./05-admin-portal.md) (middleware in [00](./00-foundation.md)) |
| 6.2 | Real upcoming events, ordered by date, on `/hub` + list | [02](./02-events.md) |
| 6.2 | `/events/[id]` shows that specific event's real data | [02](./02-events.md) |
| 6.2 | Empty state when there are no upcoming events | [02](./02-events.md) |
| 6.3 | Signed-in member RSVPs → recorded, button shows "Going" | [03](./03-rsvp.md) |
| 6.3 | RSVP again cancels (toggle); count decrements | [03](./03-rsvp.md) |
| 6.3 | Signed-out RSVP prompts sign-in, then completes (intent preserved) | [03](./03-rsvp.md) |
| 6.3 | Organizer sees real attendee count + list | [03](./03-rsvp.md) + [05](./05-admin-portal.md) |
| 6.4 | Open poll: member votes → recorded, live results shown | [04](./04-polls.md) |
| 6.4 | Already-voted member sees their choice; can't double-vote | [04](./04-polls.md) (UNIQUE + RLS from [00](./00-foundation.md)) |
| 6.4 | Organizer creates poll (N options + close date); closing shows winner | [04](./04-polls.md) + [05](./05-admin-portal.md) |
| 6.5 | Organizer submits valid event → persists + appears publicly | [05](./05-admin-portal.md) |
| 6.5 | Invalid event input → inline validation, nothing created | [05](./05-admin-portal.md) |
| 6.5 | Dashboard tiles show real counts (members, upcoming events, open polls) | [05](./05-admin-portal.md) |
| P1 | Member "My RSVPs" / event history | [06 · P1-A](./06-p1-p2-followups.md) |
| P1 | Admin edit / delete events | [06 · P1-B](./06-p1-p2-followups.md) |
| P1 | Richer dashboard activity | [06 · P1-C](./06-p1-p2-followups.md) |
| P2 | Email/notification reminders for RSVP'd events | [06 · P2-A](./06-p1-p2-followups.md) |
| P2 | Dark-mode toggle (styles already dormant-ready) | [06 · P2-B](./06-p1-p2-followups.md) |
| P2 | Search across events & members | [06 · P2-C](./06-p1-p2-followups.md) |

## How to execute these (when you're ready to build)

- Each plan ends with a **granular task checklist** — work them in the sequence above.
- There is **no test runner yet**; the plans recommend adding one (Vitest + Playwright) where it matters. `npm run build` remains the type-check/lint gate.
- RLS is the security boundary — verify policies in the Supabase SQL editor, not just the UI.
- Nothing here touches the working tree's app code; building is a separate, explicit step.
