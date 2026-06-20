import { createClient } from "@/lib/supabase/server";

export type RecentSignup = {
  userId: string;
  name: string;
  avatarUrl: string | null;
  eventTitle: string;
  eventId: string;
  createdAt: string;
  status: "going" | "cancelled";
};

export type DashboardData = {
  adminName: string;
  memberCount: number;
  upcomingEventCount: number;
  openPollCount: number;
  nextEvent: {
    id: string;
    title: string;
    starts_at: string;
    location: string | null;
    capacity: number | null;
  } | null;
  nextEventGoing: number;
  recentSignups: RecentSignup[];
};

export async function getDashboardData(): Promise<DashboardData> {
  const supabase = await createClient();
  const nowIso = new Date().toISOString();

  const [
    { data: { user } },
    members,
    upcoming,
    openPolls,
    nextEventRes,
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase
      .from("events")
      .select("id", { count: "exact", head: true })
      .gte("starts_at", nowIso),
    supabase
      .from("polls")
      .select("id", { count: "exact", head: true })
      .eq("status", "open"),
    supabase
      .from("events")
      .select("id, title, starts_at, location, capacity")
      .gte("starts_at", nowIso)
      .order("starts_at", { ascending: true })
      .limit(1)
      .maybeSingle(),
  ]);

  let adminName = user?.email ?? "Admin";
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();
    adminName = profile?.full_name ?? user.email ?? "Admin";
  }

  const nextEvent = nextEventRes.data ?? null;

  let nextEventGoing = 0;
  if (nextEvent) {
    const { count } = await supabase
      .from("rsvps")
      .select("id", { count: "exact", head: true })
      .eq("event_id", nextEvent.id)
      .eq("status", "going");
    nextEventGoing = count ?? 0;
  }

  // Recent sign-ups: latest going RSVPs joined to profiles + events (batched).
  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("user_id, event_id, status, created_at")
    .eq("status", "going")
    .order("created_at", { ascending: false })
    .limit(6);

  let recentSignups: RecentSignup[] = [];
  if (rsvps && rsvps.length > 0) {
    const userIds = [...new Set(rsvps.map((r) => r.user_id))];
    const eventIds = [...new Set(rsvps.map((r) => r.event_id))];
    const [{ data: profiles }, { data: events }] = await Promise.all([
      supabase.from("profiles").select("id, full_name, avatar_url").in("id", userIds),
      supabase.from("events").select("id, title").in("id", eventIds),
    ]);
    const pMap = new Map((profiles ?? []).map((p) => [p.id, p]));
    const eMap = new Map((events ?? []).map((e) => [e.id, e]));
    recentSignups = rsvps.map((r) => ({
      userId: r.user_id,
      name: pMap.get(r.user_id)?.full_name ?? "Member",
      avatarUrl: pMap.get(r.user_id)?.avatar_url ?? null,
      eventTitle: eMap.get(r.event_id)?.title ?? "Event",
      eventId: r.event_id,
      createdAt: r.created_at,
      status: r.status,
    }));
  }

  return {
    adminName,
    memberCount: members.count ?? 0,
    upcomingEventCount: upcoming.count ?? 0,
    openPollCount: openPolls.count ?? 0,
    nextEvent,
    nextEventGoing,
    recentSignups,
  };
}
