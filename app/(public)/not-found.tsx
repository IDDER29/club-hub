import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-md">
        <div className="size-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
          <span className="material-symbols-outlined text-4xl" aria-hidden="true">explore_off</span>
        </div>
        <p className="text-sm font-bold uppercase tracking-widest text-primary">404</p>
        <h1 className="text-3xl font-black text-stone-900 dark:text-white mt-2">
          We couldn&apos;t find that page
        </h1>
        <p className="text-stone-500 dark:text-stone-400 mt-3 leading-relaxed">
          The event or page may have been moved or no longer exists.
        </p>
        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <Link
            href="/hub"
            className="bg-primary hover:bg-primary-hover text-[#1c160d] font-bold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">event</span>
            Browse sessions
          </Link>
          <Link
            href="/"
            className="bg-stone-100 dark:bg-white/5 text-stone-700 dark:text-stone-200 font-bold px-6 py-3 rounded-full hover:bg-stone-200 dark:hover:bg-white/10 transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
