import Link from "next/link";
import EmailAuthForm from "./EmailAuthForm";

function safeNext(next: string | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("://")) {
    return "/";
  }
  return next;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const error = params.error;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-surface-light dark:bg-surface-dark rounded-[2rem] shadow-card border border-stone-200 dark:border-white/5 p-8 sm:p-10 animate-slide-up">
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <div className="size-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">forum</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-stone-900 dark:text-white">
            Join Club Hub
          </h1>
          <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
            Sign in to RSVP to sessions, vote on topics, and be part of the community.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-900/30 px-4 py-3 text-sm text-red-700 dark:text-red-300">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">error</span>
            <span>That link didn&apos;t work. Please sign in below.</span>
          </div>
        )}

        <EmailAuthForm next={next} />

        <p className="mt-6 text-center text-xs text-stone-400">
          By continuing you agree to the{" "}
          <Link href="/about" className="underline hover:text-primary">
            community guidelines
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
