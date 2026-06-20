-- Club Hub — Row-Level Security policies, is_admin() function, and poll_vote_counts view.
-- See docs/plans/00-foundation.md for full rationale.

-- Enable RLS on all tables
alter table public.profiles     enable row level security;
alter table public.events       enable row level security;
alter table public.rsvps        enable row level security;
alter table public.polls        enable row level security;
alter table public.poll_options enable row level security;
alter table public.poll_votes   enable row level security;

-- ─── is_admin() ──────────────────────────────────────────────────────────────
-- Compares the JWT email claim against the comma-separated Postgres runtime
-- parameter app.admin_emails. Seed it once via the Supabase SQL editor:
--   alter database postgres set app.admin_emails = 'you@example.com,other@example.com';
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (auth.jwt() ->> 'email') = any(
      string_to_array(current_setting('app.admin_emails', true), ',')
    ),
    false
  );
$$;

-- ─── PROFILES ────────────────────────────────────────────────────────────────
create policy "profiles: authenticated read"
  on public.profiles for select
  to authenticated
  using (true);

create policy "profiles: own update"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ─── EVENTS ──────────────────────────────────────────────────────────────────
create policy "events: public read"
  on public.events for select
  to anon, authenticated
  using (true);

create policy "events: admin insert"
  on public.events for insert
  to authenticated
  with check (public.is_admin());

create policy "events: admin update"
  on public.events for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "events: admin delete"
  on public.events for delete
  to authenticated
  using (public.is_admin());

-- ─── RSVPS ───────────────────────────────────────────────────────────────────
create policy "rsvps: authenticated read"
  on public.rsvps for select
  to authenticated
  using (true);

create policy "rsvps: own insert"
  on public.rsvps for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "rsvps: own update"
  on public.rsvps for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "rsvps: own delete"
  on public.rsvps for delete
  to authenticated
  using (auth.uid() = user_id);

-- ─── POLLS ───────────────────────────────────────────────────────────────────
create policy "polls: authenticated read"
  on public.polls for select
  to authenticated
  using (true);

create policy "polls: anon read open"
  on public.polls for select
  to anon
  using (status = 'open');

create policy "polls: admin insert"
  on public.polls for insert
  to authenticated
  with check (public.is_admin());

create policy "polls: admin update"
  on public.polls for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "polls: admin delete"
  on public.polls for delete
  to authenticated
  using (public.is_admin());

-- ─── POLL OPTIONS ────────────────────────────────────────────────────────────
create policy "poll_options: public read"
  on public.poll_options for select
  to anon, authenticated
  using (true);

create policy "poll_options: admin insert"
  on public.poll_options for insert
  to authenticated
  with check (public.is_admin());

create policy "poll_options: admin update"
  on public.poll_options for update
  to authenticated
  using (public.is_admin());

create policy "poll_options: admin delete"
  on public.poll_options for delete
  to authenticated
  using (public.is_admin());

-- ─── POLL VOTES ──────────────────────────────────────────────────────────────
-- Each member can read only their own vote; aggregate counts come from the view.
create policy "poll_votes: own read"
  on public.poll_votes for select
  to authenticated
  using (auth.uid() = user_id);

create policy "poll_votes: own insert"
  on public.poll_votes for insert
  to authenticated
  with check (auth.uid() = user_id);
-- Votes are immutable in v1: no update/delete policies.

-- ─── poll_vote_counts view ───────────────────────────────────────────────────
-- security_invoker = false: the view aggregates counts without exposing
-- individual vote rows, so all members/visitors can read totals safely.
create or replace view public.poll_vote_counts
with (security_invoker = false)
as
  select poll_id, option_id, count(*)::int as vote_count
  from public.poll_votes
  group by poll_id, option_id;

grant select on public.poll_vote_counts to authenticated, anon;
