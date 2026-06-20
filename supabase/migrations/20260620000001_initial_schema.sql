-- Club Hub — initial schema
-- Tables: profiles, events, rsvps, polls, poll_options, poll_votes
-- Single-club model (no tenant column). See docs/plans/00-foundation.md.

-- PROFILES: mirrors auth.users, auto-populated by trigger
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  email       text,
  avatar_url  text,
  created_at  timestamptz not null default now()
);

-- EVENTS
create table public.events (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  description     text,
  starts_at       timestamptz not null,
  ends_at         timestamptz,
  location        text,
  cover_image_url text,
  capacity        int,
  created_by      uuid references public.profiles(id) on delete set null,
  created_at      timestamptz not null default now()
);

create index events_starts_at_idx on public.events (starts_at);

-- RSVPS: one per member per event
create table public.rsvps (
  id          uuid primary key default gen_random_uuid(),
  event_id    uuid not null references public.events(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  status      text not null default 'going' check (status in ('going', 'cancelled')),
  created_at  timestamptz not null default now(),
  unique (event_id, user_id)
);

create index rsvps_event_id_idx on public.rsvps (event_id);

-- POLLS
create table public.polls (
  id          uuid primary key default gen_random_uuid(),
  question    text not null,
  status      text not null default 'open' check (status in ('open', 'closed')),
  closes_at   timestamptz,
  created_by  uuid references public.profiles(id) on delete set null,
  created_at  timestamptz not null default now()
);

-- POLL OPTIONS
create table public.poll_options (
  id        uuid primary key default gen_random_uuid(),
  poll_id   uuid not null references public.polls(id) on delete cascade,
  label     text not null,
  position  int not null default 0
);

create index poll_options_poll_id_idx on public.poll_options (poll_id);

-- POLL VOTES: one vote per member per poll
create table public.poll_votes (
  id          uuid primary key default gen_random_uuid(),
  poll_id     uuid not null references public.polls(id) on delete cascade,
  option_id   uuid not null references public.poll_options(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (poll_id, user_id)
);

create index poll_votes_poll_id_idx on public.poll_votes (poll_id);

-- TRIGGER: auto-create profile on first sign-in
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
