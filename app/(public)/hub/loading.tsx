export default function HubLoading() {
  return (
    <div className="flex-1 flex flex-col items-center w-full min-h-screen pb-20">
      <div className="w-full max-w-[1280px] px-4 md:px-10 py-8 flex flex-col gap-12">
        <div className="w-full aspect-[16/8] md:aspect-[21/8] rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="h-64 rounded-[2rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
            <div className="h-40 rounded-[2rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
          </div>
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="h-8 w-56 rounded-full bg-stone-100 dark:bg-white/5 animate-pulse mb-2" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-32 rounded-[2rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
