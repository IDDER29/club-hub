"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toggleRsvp } from "@/app/(public)/events/actions";

type Status = "going" | "cancelled" | null;

const ERRORS: Record<string, string> = {
  capacity_full: "Sorry, this event is full.",
  unauthenticated: "Please sign in to RSVP.",
  db_error: "Something went wrong. Please try again.",
};

export default function RsvpButton({
  eventId,
  initialStatus,
  userSignedIn,
  isFull,
}: {
  eventId: string;
  initialStatus: Status;
  userSignedIn: boolean;
  isFull: boolean;
}) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();
  const autoFired = useRef(false);

  const runToggle = (next: Status) => {
    const prev = status;
    setError(null);
    setStatus(next); // optimistic
    startTransition(async () => {
      const res = await toggleRsvp(eventId);
      if (res.error) {
        setStatus(prev); // revert
        setError(ERRORS[res.error] ?? "Something went wrong.");
      } else {
        router.refresh();
      }
    });
  };

  // Sign-in intent: after OAuth round-trip we land with ?rsvp=pending.
  useEffect(() => {
    if (autoFired.current) return;
    if (
      searchParams.get("rsvp") === "pending" &&
      userSignedIn &&
      status === null &&
      !isFull
    ) {
      autoFired.current = true;
      runToggle("going");
      router.replace(`/events/${eventId}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!userSignedIn) {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(`/events/${eventId}?rsvp=pending`)}`}
        className="w-full py-4 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined">login</span>
        Sign in to RSVP
      </Link>
    );
  }

  if (isFull && status !== "going") {
    return (
      <button
        disabled
        className="w-full py-4 rounded-xl bg-stone-200 dark:bg-white/10 text-stone-500 font-bold text-lg cursor-not-allowed"
      >
        Event Full
      </button>
    );
  }

  if (status === "going") {
    return (
      <div>
        <button
          onClick={() => runToggle("cancelled")}
          disabled={isPending}
          className="w-full py-4 rounded-xl bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-bold text-lg hover:bg-green-200 dark:hover:bg-green-900/30 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {isPending ? (
            <span className="material-symbols-outlined animate-spin">progress_activity</span>
          ) : (
            <>
              <span className="material-symbols-outlined filled-icon">check_circle</span>
              You&apos;re Going
            </>
          )}
        </button>
        <button
          onClick={() => runToggle("cancelled")}
          disabled={isPending}
          className="w-full mt-2 text-sm font-bold text-stone-400 hover:text-red-500 transition-colors disabled:opacity-60"
        >
          Cancel RSVP
        </button>
        {error && <p className="text-red-500 text-sm font-medium mt-2 text-center">{error}</p>}
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => runToggle("going")}
        disabled={isPending}
        className="w-full py-4 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-stone-900/10 dark:shadow-white/5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? (
          <span className="material-symbols-outlined animate-spin">progress_activity</span>
        ) : (
          "RSVP — I'm Going"
        )}
      </button>
      {error && <p className="text-red-500 text-sm font-medium mt-2 text-center">{error}</p>}
    </div>
  );
}
