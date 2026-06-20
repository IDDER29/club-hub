import Link from "next/link";
import type { EventWithCount } from "@/lib/events/queries";
import { formatEventTime, formatRelativeDay } from "@/lib/events/format";

export default function EventCard({ event }: { event: EventWithCount }) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="group flex flex-col sm:flex-row gap-4 p-4 rounded-[2rem] bg-surface-light dark:bg-surface-dark shadow-card border border-stone-100 dark:border-white/5 hover:shadow-card-hover hover:border-primary/30 transition-all"
    >
      <div
        className="relative shrink-0 w-full sm:w-40 h-32 rounded-2xl overflow-hidden bg-stone-200 dark:bg-stone-700 bg-cover bg-center"
        style={
          event.cover_image_url
            ? { backgroundImage: `url("${event.cover_image_url}")` }
            : undefined
        }
      >
        <span className="absolute top-2 left-2 text-[11px] font-bold uppercase tracking-wide text-primary bg-white/90 dark:bg-black/60 px-2 py-1 rounded-lg">
          {formatRelativeDay(event.starts_at)}
        </span>
      </div>

      <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
        <div>
          <h3 className="text-lg font-bold text-stone-900 dark:text-white truncate group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <div className="mt-2 flex flex-col gap-1.5 text-sm text-stone-500 dark:text-stone-400">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">schedule</span>
              {formatEventTime(event.starts_at, event.ends_at)}
            </span>
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              {event.location ?? "TBA"}
            </span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-medium text-stone-400 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">group</span>
            {event.goingCount} {event.goingCount === 1 ? "attending" : "attending"}
          </span>
          <span className="text-sm font-bold text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Reserve spot
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
