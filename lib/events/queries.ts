import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Event } from "@/lib/types/database";

export type EventWithHost = Event & {
  host: { full_name: string | null; avatar_url: string | null } | null;
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Upcoming events (starts_at >= now), soonest first. Returns [] on failure. */
export async function getUpcomingEvents(
  options?: { limit?: number },
): Promise<Event[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select(
      "id, title, description, starts_at, ends_at, location, cover_image_url, capacity, created_by, created_at",
    )
    .gte("starts_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(options?.limit ?? 20);

  if (error) {
    console.error("getUpcomingEvents:", error.message);
    return [];
  }
  return data ?? [];
}

/**
 * Single event by id, with its host profile (fetched separately to keep the
 * client strongly typed). Returns null for invalid/missing ids. Deduplicated
 * per-request with React cache() so page + generateMetadata share one fetch.
 */
export type EventRsvpState = {
  goingCount: number;
  myStatus: "going" | "cancelled" | null;
  facepile: { user_id: string; full_name: string | null; avatar_url: string | null }[];
};

/** Going count, the current user's RSVP status, and a facepile (max 8) for an event. */
export async function getEventRsvpState(
  eventId: string,
  userId: string | null,
): Promise<EventRsvpState> {
  const supabase = await createClient();

  const { data: going } = await supabase
    .from("rsvps")
    .select("user_id")
    .eq("event_id", eventId)
    .eq("status", "going");

  const goingIds = (going ?? []).map((r) => r.user_id);

  let myStatus: EventRsvpState["myStatus"] = null;
  if (userId) {
    const { data: mine } = await supabase
      .from("rsvps")
      .select("status")
      .eq("event_id", eventId)
      .eq("user_id", userId)
      .maybeSingle();
    myStatus = (mine?.status as EventRsvpState["myStatus"]) ?? null;
  }

  let facepile: EventRsvpState["facepile"] = [];
  if (goingIds.length > 0) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url")
      .in("id", goingIds.slice(0, 8));
    facepile = (profiles ?? []).map((p) => ({
      user_id: p.id,
      full_name: p.full_name,
      avatar_url: p.avatar_url,
    }));
  }

  return { goingCount: goingIds.length, myStatus, facepile };
}

export const getEventById = cache(
  async (id: string): Promise<EventWithHost | null> => {
    if (!id || !UUID_RE.test(id)) return null;
    const supabase = await createClient();

    const { data: event, error } = await supabase
      .from("events")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !event) return null;

    let host: EventWithHost["host"] = null;
    if (event.created_by) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, avatar_url")
        .eq("id", event.created_by)
        .single();
      host = profile ?? null;
    }

    return { ...event, host };
  },
);
