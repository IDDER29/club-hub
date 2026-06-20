# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Club Hub & Admin — a language-club web app with a public site (landing, student hub, event details, about) and an admin portal (dashboard, event creation, polls). Migrated from a Vite SPA to **Next.js App Router**; all page content is still static/presentational (no backend or data layer yet).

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

## Notes

- Pages render hardcoded content — the poll/event/dashboard data is not wired to any store or API. Making a feature functional means adding state/persistence end-to-end.
- Remote images currently use raw `<div style={{backgroundImage}}>` / `<img>` with `lh3.googleusercontent.com` URLs (allowed in `next.config.mjs` `remotePatterns`). They are **not** yet migrated to `next/image`.
