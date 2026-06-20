export default function EventLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
      <div className="h-10 w-32 rounded-full bg-stone-100 dark:bg-white/5 animate-pulse mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="aspect-[16/10] rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
          <div className="h-12 w-3/4 rounded-2xl bg-stone-100 dark:bg-white/5 animate-pulse" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-stone-100 dark:bg-white/5 animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-stone-100 dark:bg-white/5 animate-pulse" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="h-96 rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
