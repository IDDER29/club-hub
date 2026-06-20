export default function PollsLoading() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="h-12 w-48 rounded-2xl bg-stone-100 dark:bg-white/5 animate-pulse mb-8" />
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-24 rounded-2xl bg-stone-100 dark:bg-white/5 animate-pulse" />
        ))}
      </div>
      <div className="h-72 rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse mb-8" />
      <div className="h-48 rounded-[2.5rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
    </div>
  );
}
