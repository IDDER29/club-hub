# Club Hub — Go-Live Checklist

The app is built and builds green, but it needs a real Supabase project to actually run (auth + data). Auth is plain **email + password** — no Google/OAuth setup required. These steps require dashboard access only you have. Once done, the app works locally and on Vercel with no code changes.

Estimated time: ~15–20 minutes.

---

## 1. Create the Supabase project (~5 min)
1. Go to [supabase.com](https://supabase.com) → **New project**. Pick a name, region, and a strong DB password.
2. Once provisioned, open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (secret — server only)

## 2. Apply the database schema (~5 min)
The migrations live in `supabase/migrations/`. Either:

**Option A — Supabase CLI (recommended):**
```bash
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase db push     # applies both migration files
```

**Option B — SQL editor:** open each file in `supabase/migrations/` (in order) and run its contents in the Supabase **SQL Editor**:
- `20260620000001_initial_schema.sql` (tables + profile trigger)
- `20260620000002_rls_policies.sql` (RLS, `is_admin()`, `poll_vote_counts` view)

Verify in **Table Editor** that `profiles, events, rsvps, polls, poll_options, poll_votes` all exist.

## 3. Seed the admin allowlist for RLS (~1 min)
In the Supabase **SQL Editor**, run (replace with your email(s)):
```sql
alter database postgres set app.admin_emails = 'idderaitelmouden@gmail.com';
```
> This powers the `is_admin()` SQL function used by RLS. It must match `ADMIN_EMAILS` in your env (step 5). Re-run whenever the admin list changes.

## 4. Email auth settings (~2 min)
Email/password auth is **on by default** in Supabase — nothing to install. Two optional settings (Authentication → Providers → Email, and Authentication → URL Configuration):
- **Confirm email** — if you turn this **OFF**, a new account is signed in immediately after "Create Account" (simplest for testing). If you leave it **ON**, new users get a confirmation email and must click the link before signing in (the `/auth/callback` route handles that link).
- **Site URL** → `http://localhost:3000` for dev (or your Vercel domain for prod). Used for the confirmation-email link only.

## 5. Set environment variables (~3 min)
Copy `.env.example` to `.env.local` and fill in real values:
```
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_EMAILS=idderaitelmouden@gmail.com
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```
> `ADMIN_EMAILS` must match the `app.admin_emails` DB parameter from step 3.

## 6. Run it locally (~2 min)
```bash
npm run dev
```
- Visit `http://localhost:3000` → click **Join Club** → **Create Account** with your email + a password (use the email in `ADMIN_EMAILS` so you get admin access).
- Check Supabase **Table Editor → profiles**: your row should appear.
- Sign in with your admin email → `/admin/dashboard` loads. A non-admin account is redirected to `/login`.
- Create an event in `/admin/create-event` → it appears on `/hub` and the landing page.
- Create a poll in `/admin/polls` → vote on `/hub` → results update; you can't vote twice.

## 7. Deploy to Vercel (~10 min)
1. Push the branch and open a PR (or merge to `main`):
   ```bash
   git push -u origin nextjs-migration
   ```
2. In **Vercel** → import the GitHub repo (`IDDER29/club-hub`).
3. Add all five env vars from step 5 in **Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to the Vercel production domain; mark `SUPABASE_SERVICE_ROLE_KEY` + `ADMIN_EMAILS` as not exposed to the browser — they already have no `NEXT_PUBLIC_` prefix).
4. Update **Supabase → Authentication → URL Configuration → Site URL** to the production domain (only matters if email confirmation is on).
5. Deploy. Re-run the step 6 smoke tests against the production URL.

---

## Acceptance smoke tests (after go-live)
- [ ] Signed-out visitor can browse `/`, `/hub`, `/events/[id]`.
- [ ] `/admin/*` redirects signed-out and non-admin users to `/login`.
- [ ] Creating an account (email + password) creates a `profiles` row.
- [ ] Member RSVP toggles and the count + facepile update; no double-RSVP.
- [ ] Member can vote once per poll; results show live; admin can create/close polls.
- [ ] Admin dashboard shows real member / event / poll counts.

## Known v1 limitations (by design)
- **UTC times** — event times display in UTC (`lib/events/format.ts`, single constant to change).
- **No auto-close** — polls close only when an admin clicks "Close Poll" (`closes_at` is informational).
- **Capacity** — enforced atomically via the `toggle_rsvp` Postgres function (locks the event row), so concurrent RSVPs cannot overbook.
- **Cover images** — events use a default cover URL; no upload yet (Supabase Storage is the future path).
- **Two admin sources of truth** — `ADMIN_EMAILS` (env, for Next.js) and `app.admin_emails` (Postgres, for RLS) must be kept in sync manually.
