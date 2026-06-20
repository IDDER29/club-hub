-- Atomic RSVP toggle that prevents overbooking under concurrent requests.
-- Locks the event row (FOR UPDATE) so the capacity check and the write happen
-- as one serialized unit. Returns the new state: 'going' | 'cancelled' | 'full' | 'not_found'.
create or replace function public.toggle_rsvp(p_event_id uuid)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user      uuid := auth.uid();
  v_capacity  int;
  v_going     int;
  v_existing  text;
begin
  if v_user is null then
    return 'unauthenticated';
  end if;

  -- Serialize concurrent RSVPs for this event on the event row.
  select capacity into v_capacity
  from public.events
  where id = p_event_id
  for update;

  if not found then
    return 'not_found';
  end if;

  select status into v_existing
  from public.rsvps
  where event_id = p_event_id and user_id = v_user;

  -- Cancel an existing 'going' RSVP — never capacity-limited.
  if v_existing = 'going' then
    update public.rsvps set status = 'cancelled'
    where event_id = p_event_id and user_id = v_user;
    return 'cancelled';
  end if;

  -- Going / re-going path: enforce capacity while the row is locked.
  if v_capacity is not null then
    select count(*) into v_going
    from public.rsvps
    where event_id = p_event_id and status = 'going';
    if v_going >= v_capacity then
      return 'full';
    end if;
  end if;

  if v_existing = 'cancelled' then
    update public.rsvps set status = 'going'
    where event_id = p_event_id and user_id = v_user;
  else
    insert into public.rsvps (event_id, user_id, status)
    values (p_event_id, v_user, 'going');
  end if;

  return 'going';
end;
$$;

grant execute on function public.toggle_rsvp(uuid) to authenticated;
