"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ToggleRsvpResult = { ok?: true; error?: string };

/**
 * Insert, cancel, or re-activate the current user's RSVP for an event.
 * Delegates to the atomic `toggle_rsvp` Postgres function, which locks the
 * event row so concurrent RSVPs can't overbook a full event.
 */
export async function toggleRsvp(eventId: string): Promise<ToggleRsvpResult> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("toggle_rsvp", {
    p_event_id: eventId,
  });

  if (error) return { error: "db_error" };

  switch (data) {
    case "going":
    case "cancelled":
      revalidatePath(`/events/${eventId}`);
      return { ok: true };
    case "full":
      return { error: "capacity_full" };
    case "unauthenticated":
      return { error: "unauthenticated" };
    default:
      return { error: "db_error" };
  }
}
