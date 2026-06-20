export default function DashboardLoading() {
  return (
    <div className="space-y-8">
      <div className="h-12 w-72 rounded-2xl bg-stone-100 dark:bg-white/5 animate-pulse" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        <div className="lg:col-span-8 aspect-[16/9] md:aspect-[21/10] rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex-1 min-h-[200px] rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-28 rounded-[1.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
            <div className="h-28 rounded-[1.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-16 rounded-2xl bg-stone-100 dark:bg-white/5 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
