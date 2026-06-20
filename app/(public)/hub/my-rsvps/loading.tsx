export default function MyRsvpsLoading() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 md:px-10 py-10">
      <div className="h-9 w-40 rounded-full bg-stone-100 dark:bg-white/5 animate-pulse mb-8" />
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 rounded-[2rem] bg-stone-100 dark:bg-white/5 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
