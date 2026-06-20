"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ToggleRsvpResult = { ok?: true; error?: string };

async function isEventFull(
  supabase: Awaited<ReturnType<typeof createClient>>,
  eventId: string,
): Promise<boolean> {
  const { data: event } = await supabase
    .from("events")
    .select("capacity")
    .eq("id", eventId)
    .single();
  if (!event?.capacity) return false;
  const { count } = await supabase
    .from("rsvps")
    .select("id", { count: "exact", head: true })
    .eq("event_id", eventId)
    .eq("status", "going");
  return (count ?? 0) >= event.capacity;
}

/** Insert, cancel, or re-activate the current user's RSVP for an event. */
export async function toggleRsvp(eventId: string): Promise<ToggleRsvpResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "unauthenticated" };

  const { data: existing } = await supabase
    .from("rsvps")
    .select("id, status")
    .eq("event_id", eventId)
    .eq("user_id", user.id)
    .maybeSingle();

  let error;
  if (!existing) {
    if (await isEventFull(supabase, eventId)) return { error: "capacity_full" };
    ({ error } = await supabase
      .from("rsvps")
      .insert({ event_id: eventId, user_id: user.id, status: "going" }));
  } else if (existing.status === "going") {
    ({ error } = await supabase
      .from("rsvps")
      .update({ status: "cancelled" })
      .eq("id", existing.id));
  } else {
    if (await isEventFull(supabase, eventId)) return { error: "capacity_full" };
    ({ error } = await supabase
      .from("rsvps")
      .update({ status: "going" })
      .eq("id", existing.id));
  }

  if (error) return { error: "db_error" };
  revalidatePath(`/events/${eventId}`);
  return { ok: true };
}
