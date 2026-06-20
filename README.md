# Club Hub & Admin

A language-club web app — public site (landing, student hub, events, about) plus an admin portal (dashboard, event creation, polls). Built with **Next.js (App Router)**, React 19, TypeScript, and Tailwind CSS.

## Run Locally

**Prerequisites:** Node.js 18.18+

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (type-check + lint) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Structure

- `app/(public)/` — public pages and layout (`/`, `/hub`, `/events/[id]`, `/about`)
- `app/admin/` — admin portal and layout (`/admin/dashboard`, `/admin/create-event`, `/admin/polls`)
- `tailwind.config.ts` — design tokens (colors, fonts, shadows, animations)
- `app/globals.css` — Tailwind directives + custom base CSS

See [CLAUDE.md](./CLAUDE.md) for architecture details.
