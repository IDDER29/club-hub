export type FacepileAttendee = {
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
};

export default function AttendeesFacepile({
  attendees,
  totalCount,
}: {
  attendees: FacepileAttendee[];
  totalCount: number;
}) {
  if (totalCount === 0) {
    return (
      <p className="text-stone-500 dark:text-stone-400 text-sm font-medium">
        No attendees yet — be the first!
      </p>
    );
  }

  const overflow = totalCount - attendees.length;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {attendees.map((a) => (
        <div
          key={a.user_id}
          title={a.full_name ?? undefined}
          className="w-12 h-12 rounded-2xl bg-stone-200 dark:bg-white/5 border border-white dark:border-white/5 bg-cover bg-center shadow-sm flex items-center justify-center text-stone-500 font-bold"
          style={a.avatar_url ? { backgroundImage: `url("${a.avatar_url}")` } : undefined}
        >
          {!a.avatar_url && (a.full_name?.charAt(0).toUpperCase() ?? "?")}
        </div>
      ))}
      {overflow > 0 && (
        <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-white/5 flex items-center justify-center text-xs font-bold text-stone-500 border border-dashed border-stone-300 dark:border-white/20">
          +{overflow}
        </div>
      )}
    </div>
  );
}
