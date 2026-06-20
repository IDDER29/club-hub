import Link from "next/link";
import type { EventWithCount } from "@/lib/events/queries";
import { formatEventTime, formatRelativeDay } from "@/lib/events/format";

export default function HappeningNowCard({ event }: { event: EventWithCount | null }) {
  if (!event) {
    return (
      <div className="lg:col-span-8 group relative bg-stone-900 rounded-[3rem] overflow-hidden min-h-[400px] flex items-center justify-center text-center p-10">
        <div>
          <span className="material-symbols-outlined text-5xl text-white/40">event_busy</span>
          <p className="mt-4 text-white font-bold text-xl">No upcoming events</p>
          <p className="mt-1 text-white/60 text-sm">Check back soon — something's being planned.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-8 group relative bg-stone-900 rounded-[3rem] overflow-hidden min-h-[400px] flex flex-col justify-end">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
        style={
          event.cover_image_url
            ? { backgroundImage: `url("${event.cover_image_url}")` }
            : undefined
        }
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      <div className="relative z-10 p-8 md:p-10 text-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold uppercase tracking-wide bg-primary text-[#1c160d] px-3 py-1 rounded-full">
            Next Up
          </span>
          <span className="text-xs font-bold uppercase tracking-wide bg-white/15 backdrop-blur px-3 py-1 rounded-full">
            {event.goingCount} Going
          </span>
        </div>
        <p className="text-sm font-medium text-white/80 mb-1">
          {formatRelativeDay(event.starts_at)} · {formatEventTime(event.starts_at, event.ends_at)}
        </p>
        <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4 drop-shadow-lg">
          {event.title}
        </h3>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/events/${event.id}`}
            className="bg-primary hover:bg-primary-hover text-[#1c160d] text-sm font-bold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>RSVP Now</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
          {event.location && (
            <span className="flex items-center gap-2 text-sm font-medium text-white/80">
              <span className="material-symbols-outlined text-lg">location_on</span>
              {event.location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
