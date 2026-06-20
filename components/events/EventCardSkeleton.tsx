export default function EventCardSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-[2rem] bg-surface-light dark:bg-surface-dark border border-stone-100 dark:border-white/5">
      <div className="shrink-0 w-full sm:w-40 h-32 rounded-2xl bg-stone-100 dark:bg-white/5 animate-pulse" />
      <div className="flex-1 flex flex-col justify-between py-1 gap-3">
        <div className="space-y-2">
          <div className="h-5 w-2/3 rounded bg-stone-100 dark:bg-white/5 animate-pulse" />
          <div className="h-4 w-1/2 rounded bg-stone-100 dark:bg-white/5 animate-pulse" />
          <div className="h-4 w-1/3 rounded bg-stone-100 dark:bg-white/5 animate-pulse" />
        </div>
        <div className="h-4 w-24 rounded bg-stone-100 dark:bg-white/5 animate-pulse" />
      </div>
    </div>
  );
}
