import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getEventById } from "@/lib/events/queries";
import { formatEventDate } from "@/lib/events/format";
import { deleteEvent } from "@/app/admin/actions";
import ConfirmSubmitButton from "@/components/ConfirmSubmitButton";

type Attendee = {
  user_id: string;
  status: "going" | "cancelled";
  created_at: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
};

export default async function AdminEventAttendees({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  const supabase = await createClient();
  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("user_id, status, created_at")
    .eq("event_id", id)
    .order("created_at", { ascending: false });

  const ids = (rsvps ?? []).map((r) => r.user_id);
  const profileMap = new Map<
    string,
    { full_name: string | null; email: string | null; avatar_url: string | null }
  >();
  if (ids.length > 0) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id, full_name, email, avatar_url")
      .in("id", ids);
    (profiles ?? []).forEach((p) =>
      profileMap.set(p.id, {
        full_name: p.full_name,
        email: p.email,
        avatar_url: p.avatar_url,
      }),
    );
  }

  const attendees: Attendee[] = (rsvps ?? []).map((r) => ({
    user_id: r.user_id,
    status: r.status,
    created_at: r.created_at,
    full_name: profileMap.get(r.user_id)?.full_name ?? null,
    email: profileMap.get(r.user_id)?.email ?? null,
    avatar_url: profileMap.get(r.user_id)?.avatar_url ?? null,
  }));

  const goingCount = attendees.filter((a) => a.status === "going").length;
  const cancelledCount = attendees.length - goingCount;

  return (
    <div className="max-w-5xl mx-auto">
      <Link
        href="/admin/dashboard"
        className="inline-flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors mb-6"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="bg-surface-light dark:bg-surface-dark rounded-[2.5rem] p-8 border border-stone-200 dark:border-white/5 shadow-card mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-black text-stone-900 dark:text-white">{event.title}</h1>
            <p className="text-stone-500 dark:text-stone-400 font-medium mt-1">
              {formatEventDate(event.starts_at)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/admin/create-event?edit=${event.id}`}
              className="px-4 py-2 rounded-full bg-stone-100 dark:bg-white/5 text-stone-700 dark:text-stone-200 text-sm font-bold hover:bg-stone-200 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
              Edit
            </Link>
            <form action={deleteEvent}>
              <input type="hidden" name="eventId" value={event.id} />
              <ConfirmSubmitButton
                confirm={`Delete "${event.title}"? This also removes all its RSVPs and can't be undone.`}
                pendingLabel="Deleting…"
                className="px-4 py-2 rounded-full bg-red-50 dark:bg-red-900/15 text-red-600 dark:text-red-400 text-sm font-bold hover:bg-red-100 dark:hover:bg-red-900/25 transition-colors flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
                Delete
              </ConfirmSubmitButton>
            </form>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 mt-6">
          <div>
            <p className="text-3xl font-black text-primary">{goingCount}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-400">Going</p>
          </div>
          <div>
            <p className="text-3xl font-black text-stone-400">{cancelledCount}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-400">Cancelled</p>
          </div>
          <div>
            <p className="text-3xl font-black text-stone-900 dark:text-white">
              {event.capacity ?? "∞"}
            </p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-400">Capacity</p>
          </div>
        </div>
      </div>

      {/* Attendee list */}
      <div className="bg-surface-light dark:bg-surface-dark rounded-[2.5rem] p-6 border border-stone-200 dark:border-white/5 shadow-card">
        <h2 className="font-bold text-lg text-stone-900 dark:text-white px-2 mb-4">Attendees</h2>
        {attendees.length === 0 ? (
          <div className="text-center py-12 text-stone-400">
            <span className="material-symbols-outlined text-4xl block mb-2">event_busy</span>
            <p className="font-bold">No RSVPs yet</p>
          </div>
        ) : (
          <div className="divide-y divide-stone-100 dark:divide-white/5">
            {attendees.map((a) => (
              <div key={a.user_id} className="flex items-center gap-4 p-3">
                <div
                  className="size-10 rounded-full bg-stone-200 dark:bg-white/5 bg-cover bg-center flex items-center justify-center text-stone-500 font-bold shrink-0"
                  style={a.avatar_url ? { backgroundImage: `url("${a.avatar_url}")` } : undefined}
                >
                  {!a.avatar_url && (a.full_name?.charAt(0).toUpperCase() ?? "?")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-stone-900 dark:text-white truncate">
                    {a.full_name ?? "Member"}
                  </p>
                  <p className="text-xs text-stone-500 truncate">{a.email}</p>
                </div>
                <span className="text-xs text-stone-400 hidden sm:block">
                  {new Date(a.created_at).toLocaleDateString()}
                </span>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    a.status === "going"
                      ? "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400"
                      : "bg-stone-100 dark:bg-white/5 text-stone-500"
                  }`}
                >
                  {a.status === "going" ? "Going" : "Cancelled"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
