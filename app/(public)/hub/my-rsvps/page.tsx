import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getMyRsvps, type MyRsvp } from "@/lib/events/queries";
import { formatEventDate, formatEventTime } from "@/lib/events/format";
import { cancelRsvp } from "./actions";
import ConfirmSubmitButton from "@/components/ConfirmSubmitButton";

function RsvpRow({ item, past }: { item: MyRsvp; past: boolean }) {
  const { event } = item;
  const cancelled = item.status === "cancelled";
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-[2rem] bg-surface-light dark:bg-surface-dark shadow-card border border-stone-100 dark:border-white/5">
      <Link
        href={`/events/${event.id}`}
        className="relative shrink-0 w-full sm:w-32 h-24 rounded-2xl overflow-hidden bg-stone-200 dark:bg-stone-700 bg-cover bg-center"
        style={event.cover_image_url ? { backgroundImage: `url("${event.cover_image_url}")` } : undefined}
      />
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <Link href={`/events/${event.id}`} className="font-bold text-stone-900 dark:text-white truncate hover:text-primary transition-colors">
          {event.title}
        </Link>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          {formatEventDate(event.starts_at)} · {formatEventTime(event.starts_at, event.ends_at)}
        </p>
        {event.location && (
          <p className="text-xs text-stone-400 mt-0.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">location_on</span>
            {event.location}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:justify-center">
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${
            cancelled
              ? "bg-stone-100 dark:bg-white/5 text-stone-500"
              : "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400"
          }`}
        >
          {cancelled ? "Cancelled" : "Going"}
        </span>
        {!cancelled && !past && (
          <form action={cancelRsvp}>
            <input type="hidden" name="rsvpId" value={item.rsvpId} />
            <ConfirmSubmitButton
              confirm={`Cancel your RSVP for "${event.title}"?`}
              pendingLabel="Cancelling…"
              className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors px-3 py-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-900/10"
            >
              Cancel RSVP
            </ConfirmSubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}

export default async function MyRsvpsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/hub/my-rsvps");

  const rsvps = await getMyRsvps(user.id);
  const now = Date.now();
  const upcoming = rsvps
    .filter((r) => new Date(r.event.starts_at).getTime() >= now)
    .sort((a, b) => new Date(a.event.starts_at).getTime() - new Date(b.event.starts_at).getTime());
  const past = rsvps.filter((r) => new Date(r.event.starts_at).getTime() < now);

  return (
    <div className="w-full max-w-3xl mx-auto px-4 md:px-10 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-stone-900 dark:text-white">My RSVPs</h1>
        <Link href="/hub" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Hub
        </Link>
      </div>

      {rsvps.length === 0 ? (
        <div className="text-center py-16 rounded-[2.5rem] bg-surface-light dark:bg-surface-dark border border-stone-100 dark:border-white/5">
          <span className="material-symbols-outlined text-6xl text-stone-300 dark:text-stone-600">event_busy</span>
          <p className="text-stone-500 dark:text-stone-300 font-bold text-xl mt-4">No RSVPs yet</p>
          <Link href="/hub" className="inline-flex items-center gap-1 text-primary font-bold mt-3 hover:underline">
            Browse sessions <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          <section>
            <h2 className="text-lg font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 rounded-full bg-primary block" />
              Upcoming
            </h2>
            {upcoming.length === 0 ? (
              <p className="text-stone-400 text-sm font-medium">Nothing upcoming — find your next session on the hub.</p>
            ) : (
              <div className="space-y-3">
                {upcoming.map((r) => (
                  <RsvpRow key={r.rsvpId} item={r} past={false} />
                ))}
              </div>
            )}
          </section>

          {past.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 rounded-full bg-stone-300 dark:bg-stone-600 block" />
                Past
              </h2>
              <div className="space-y-3 opacity-80">
                {past.map((r) => (
                  <RsvpRow key={r.rsvpId} item={r} past={true} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
