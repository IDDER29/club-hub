/**
 * Pure date/time formatting for events. UTC-based for v1 (Server Components can't
 * read the browser timezone). To switch to local time later, change TZ here.
 */
const TZ = "UTC";

export function formatEventDate(startsAt: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: TZ,
  }).format(new Date(startsAt));
}

export function formatEventTime(
  startsAt: string,
  endsAt: string | null,
): string {
  const fmt = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: TZ,
  });
  const start = fmt.format(new Date(startsAt));
  if (!endsAt) return `${start} (UTC)`;
  return `${start} – ${fmt.format(new Date(endsAt))} (UTC)`;
}

/** "Today" / "Tomorrow" / weekday (within 7 days) / short date otherwise. */
export function formatRelativeDay(
  startsAt: string,
  now: Date = new Date(),
): string {
  const start = new Date(startsAt);
  const dayMs = 24 * 60 * 60 * 1000;
  const startDay = Date.UTC(
    start.getUTCFullYear(),
    start.getUTCMonth(),
    start.getUTCDate(),
  );
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diffDays = Math.round((startDay - today) / dayMs);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays > 1 && diffDays < 7) {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      timeZone: TZ,
    }).format(start);
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: TZ,
  }).format(start);
}
