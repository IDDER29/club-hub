# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Club Hub & Admin — a language-club web app with a public site (landing, student hub, event details, about) and an admin portal (dashboard, event creation, polls). **Next.js App Router** front end backed by **Supabase** (Postgres + Auth + RLS). Events, RSVPs, and polls are wired end-to-end; auth is **email + password** with an email-allowlist for admin access. Needs a Supabase project + env vars to run — see `docs/GO-LIVE.md`.

## Commands

```bash
npm install        # install dependencies
npm run dev        # Next.js dev server (http://localhost:3000)
npm run build      # production build (also runs type-check + lint)
npm run start      # serve the production build
npm run lint       # ESLint (next lint)
```

`npm run build` is the real check — it type-checks the whole tree and lints. There is no separate test suite. ESLint config lives in `.eslintrc.json` (`next/core-web-vitals`) with `react/no-unescaped-entities` disabled so natural apostrophes/quotes in copy don't fail the build. Note `next lint` is deprecated and will be removed in Next 16.

## Architecture

- **Stack:** Next.js 15 (App Router) + React 19 + TypeScript. Server Components by default; `'use client'` is added only where needed.
- **Routing is file-based under `app/`.** Two layouts wrap the two areas of the app:
  - `app/(public)/layout.tsx` — public chrome (navbar/footer). Route group `(public)` does **not** appear in the URL. Pages: `/` (`page.tsx`), `/hub`, `/events/[id]`, `/about`.
  - `app/admin/layout.tsx` — admin sidebar shell. Pages: `/admin/dashboard`, `/admin/create-event`, `/admin/polls`. `app/admin/page.tsx` redirects `/admin` → `/admin/dashboard`.
- **Client vs server components:** both layouts are `'use client'` because they use `usePathname()` for active-nav highlighting. `app/admin/create-event/page.tsx` is `'use client'` (uses `useState`). Every other page is a static Server Component.
- **Root layout (`app/layout.tsx`)** sets `<html>`/`<body>`, loads the three fonts via `next/font/google` as CSS variables (`--font-display` Plus Jakarta Sans, `--font-body` Inter, `--font-work` Work Sans), and links the **Material Symbols** icon font in `<head>`.
- **Path alias:** `@/*` maps to the repo root (`tsconfig.json`).
- **Navigation:** use `next/link` (`href=`, not `to=`) and `next/navigation` (`usePathname`, `redirect`). No React Router.

## Styling

- **Tailwind CSS is build-time** (`tailwind.config.ts` + `postcss.config.mjs`), not the old CDN script. The full theme — orange `primary` scale, teal `secondary`, stone `background`/`surface`, custom shadows (`glow`, `card`), and animations (`fade-in`, `slide-up`, `float`, `shimmer`) — lives in `tailwind.config.ts`. Add theme tokens there.
- Dark mode is class-based (`darkMode: 'class'`) and components ship paired `dark:` variants throughout — **but nothing currently adds the `dark` class to `<html>`**, so the dark styles are dormant. Activating dark mode means adding a theme toggle/provider that sets that class; the styling is already in place.
- `app/globals.css` holds the `@tailwind` directives plus custom CSS (base body font, `.material-symbols-outlined` / `.filled-icon` font-variation-settings, custom scrollbars, `::selection`).
- Plugins enabled: `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/container-queries`.
- Icons: `<span className="material-symbols-outlined">name</span>`; add `filled-icon` for the filled variant.

## Data layer & auth (Supabase)

- **Clients** (`lib/supabase/`): `server.ts` (`@supabase/ssr` `createServerClient`, for Server Components/Actions/Route Handlers), `client.ts` (`createBrowserClient`, for `'use client'`), `admin.ts` (service-role, **server-only**, RLS-bypass — avoid unless necessary). `middleware.ts` refreshes the session on every request (calls `getUser()`).
- **Auth**: email + password (`@supabase/ssr`). `app/auth/actions.ts` (`signIn`/`signUp`/`signOut`), `app/(public)/login/EmailAuthForm.tsx` (sign-in / create-account toggle). `app/auth/callback/route.ts` handles the email-confirmation link (open-redirect-guarded `next`). A signup trigger auto-creates a `public.profiles` row (name passed via `signUp` `options.data.full_name`). Admin = email in `ADMIN_EMAILS` via `lib/auth/isAdmin.ts`; `app/admin/layout.tsx` is a server gate that redirects non-admins.
- **Schema & RLS** live in `supabase/migrations/` (tables: profiles, events, rsvps, polls, poll_options, poll_votes; `is_admin()` SQL fn; `poll_vote_counts` security-definer view). Every admin mutation is guarded both in the server action (`isAdmin`) and by RLS. `lib/types/database.ts` is **hand-authored** to match the migrations — keep it in sync (or regenerate via `npm run db:types` once a project is linked).
- **Data access by feature**: `lib/events/queries.ts`, `lib/polls/queries.ts`, `lib/admin/dashboard.ts`; server actions in `app/admin/actions.ts`, `app/admin/polls/actions.ts`, `app/(public)/events/actions.ts`, `app/(public)/hub/actions.ts`. Actions call `revalidatePath` after writes.
- **Env**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAILS`, `SUPABASE_SERVICE_ROLE_KEY` (see `.env.example`). `ADMIN_EMAILS` (env, for Next.js) and the `app.admin_emails` Postgres parameter (for RLS) must be kept in sync.

## Notes

- **Tests**: `npm test` (Vitest) covers pure logic (`isAdmin`, event formatters). `server-only` is stubbed in `vitest.config.ts`.
- **Docs**: product/planning in `docs/` (`VISION.md`, `PRD.md`, `plans/`); deployment steps in `docs/GO-LIVE.md`.
- v1 conventions: event times display in **UTC** (`lib/events/format.ts`); polls close only via the admin "Close Poll" action; event cover images use a default URL (no upload yet).
- Remote images use raw `<div style={{backgroundImage}}>` / `<img>` (lint warnings are intentional for arbitrary remote covers) or `next/image` for Google avatars (`lh3.googleusercontent.com`, allowed in `next.config.mjs`).
