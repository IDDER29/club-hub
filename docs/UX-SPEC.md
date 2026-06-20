# Club Hub — Per-Page UX Spec

Defines, for every page: its **goal**, **primary user**, **what content belongs**, **how it behaves**, what's **extra** (remove), and what's **missing** (add). Grounded in [VISION.md](./VISION.md): members come to *show up, take part, belong*; organizers come to *run the club*; principle = **real data, never fake** + **members-first, friction-last**.

Legend: ✂️ extra to remove · ➕ missing to add.

---

## `/` Landing
- **Goal:** convert a prospective member to *join*, and give a returning member a one-tap path to what's next. It is a doorway, not a marketing site.
- **Primary user:** first-time visitor (prospect) > returning member.
- **Content that belongs:** a tight hero (one promise + primary "Join" CTA + secondary "Learn more"), the language marquee (reinforces the theme), the **next real event** (Happening Now), a short "why" (3 value props), one closing Join CTA.
- **Behavior:** fast, scannable, mobile-first; fits ~1.5–2 screens; no fabricated numbers.
- ✂️ **Extra:** the "Wall of Love" testimonial masonry (5 invented people + quotes), the fake "video preview", and the "500+ Members / 12 Languages" stat floater — all fabricated, and they roughly double the page height. The hero was oversized (min-h 650 + text-8xl).
- ➕ **Missing:** honest social proof once live (real member/event counts), a one-line "who it's for" (students, all levels).

## `/hub` Student Hub
- **Goal:** the member's home base — see upcoming sessions, vote on the topic, reach "My RSVPs".
- **Primary user:** signed-in member.
- **Content:** compact welcome, **upcoming sessions list** (real), **poll widget** (real), link to My RSVPs, one helpful tip.
- **Behavior:** works signed-out (browse) but optimized for signed-in; clear empty states.
- ✂️ **Extra:** the oversized cinematic hero (utility page, not a splash), the fabricated "124 students / Did you know? 40%" stats, and the **duplicate "Student Voices" testimonial section** at the bottom (same fake content as the old landing).
- ➕ **Missing:** later — filter by language/level.

## `/events/[id]` Event Detail
- **Goal:** give a member everything to decide, then RSVP in one tap.
- **Primary user:** member (signed-in or about to).
- **Content:** cover, title, host, real description, when/where, **RSVP**, who's going, spots left.
- **Behavior:** RSVP optimistic + sign-in intent; 404 on missing.
- ✂️ **Extra:** the **"$0 / Total Free" pricing block** (a free club has no price — it's meaningless), the static **"What to expect" grid** (fabricated, identical for every event), the decorative **mini-map** ("View on Map" goes nowhere), and **"Add to Calendar"** (dead).
- ➕ **Missing:** a share action that works; real "what to expect" should come from the description.

## `/about` About
- **Goal:** tell the club's story + values; nudge join.
- **Primary user:** prospect.
- **Content:** mission, a few values, optional real team.
- ✂️ **Extra:** the infinite-spinning dashed ring (ignores reduced-motion, can overflow on mobile); fabricated team avatars with no real data.
- ➕ **Missing:** real contact / join link (now points to /login ✓).

## `/login` Sign in / Create account
- **Goal:** get a member in (or signed up) with the least friction.
- **Content:** email + password, sign-in/create toggle, inline errors. ✓ in good shape.
- ➕ **Missing (later):** forgot-password, show/hide password toggle.

## `/hub/my-rsvps` My RSVPs
- **Goal:** a member sees and manages their commitments.
- **Content:** upcoming + past RSVPs, cancel (with confirm ✓), empty state. ✓ in good shape.

## `/admin/dashboard` Admin Dashboard
- **Goal:** the organizer's pulse + quick actions.
- **Primary user:** organizer.
- **Content:** real counts (members / upcoming / open polls ✓), next event, recent sign-ups, "Create Event".
- ✂️ **Extra:** the header **search box + notifications bell** are decorative and do nothing — remove or hide until real.
- ➕ **Missing (later):** real recent-activity feed, working search.

## `/admin/create-event` Create / Edit Event
- **Goal:** create or edit an event quickly with only fields that persist.
- **Content that belongs:** cover, title, description, date, start/end, location, capacity. ✓
- ✂️ **Extra:** **Price** input, **Visibility** radios, **"Registration Required"** toggle, **"What to expect" tags**, and the **Club** select — none of these have a database column or do anything, so they mislead the organizer.
- ➕ **Missing (later):** real cover image upload (currently a fixed set).

## `/admin/polls` Polls
- **Goal:** create + close polls, see live results. ✓ in good shape (CreatePollModal, PollCard, history).
- ✂️ **Extra:** none significant after the rebuild.

## `/admin/events/[id]` Event Attendees
- **Goal:** organizer sees who's coming + can edit/delete the event.
- **Content:** counts, attendee list, edit/delete (with confirm ✓).
- ✂️ **Extra:** the **Export** stub does nothing (hide it); cancelled RSVPs sit in the main list — separate or de-emphasize.

---

## Cross-cutting principles applied
- **No fabricated content** anywhere users can see it (fake names, quotes, stats, prices, fields that don't save).
- **Right-size each page to its job:** marketing weight only on the landing; admin/utility pages stay dense and functional.
- **Every visible control does something** (or is removed). Decorative-only elements get `aria-hidden`.
- **Mobile-first, scannable**, with real empty/loading states.

Implementation order: Landing (done first — biggest/most-marketing) → hub trims → event-detail trims → admin form trims → about/dashboard trims.
