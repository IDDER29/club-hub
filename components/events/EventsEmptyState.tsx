export default function EventsEmptyState() {
  return (
    <div className="flex flex-col items-center text-center rounded-[2.5rem] bg-surface-light dark:bg-surface-dark shadow-card border border-stone-100 dark:border-white/5 p-10">
      <span className="material-symbols-outlined text-6xl text-stone-300 dark:text-stone-600">
        event_busy
      </span>
      <h3 className="text-xl font-bold text-stone-500 dark:text-stone-300 mt-4">
        No sessions scheduled yet
      </h3>
      <p className="text-sm text-stone-400 mt-2">
        Check back soon — the next session is being planned.
      </p>
    </div>
  );
}
