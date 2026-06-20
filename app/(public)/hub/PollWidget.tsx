"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { submitVote } from "@/app/(public)/hub/actions";
import type { PollResults, OptionResult } from "@/lib/polls/queries";

const VOTE_ERRORS: Record<string, string> = {
  already_voted: "You've already voted.",
  poll_closed: "This poll has closed.",
  invalid_option: "That option is no longer available.",
  unauthenticated: "Please sign in to vote.",
  db_error: "Something went wrong. Try again.",
};

function closesBadge(closesAt: string | null): string | null {
  if (!closesAt) return null;
  const ms = new Date(closesAt).getTime() - Date.now();
  if (ms <= 0) return "Closing";
  const hours = ms / 3_600_000;
  if (hours < 24) return "Ends Today";
  if (hours < 48) return "Ends Tmrw";
  return `Ends ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(closesAt))}`;
}

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface-light dark:bg-surface-dark rounded-[2rem] p-8 shadow-card border border-stone-200 dark:border-white/5 relative overflow-hidden group">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function Header({ badge }: { badge: string | null }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
          <span className="material-symbols-outlined">poll</span>
        </div>
        <h3 className="text-xl font-bold text-stone-900 dark:text-white">Vote Next Topic</h3>
      </div>
      {badge && (
        <span className="text-xs font-bold uppercase tracking-wide text-primary bg-primary/5 px-2 py-1 rounded-lg">
          {badge}
        </span>
      )}
    </div>
  );
}

function Results({
  options,
  totalVotes,
  myOptionId,
}: {
  options: OptionResult[];
  totalVotes: number;
  myOptionId: string | null;
}) {
  const leadId = options.reduce<OptionResult | null>(
    (lead, o) => (!lead || o.voteCount > lead.voteCount ? o : lead),
    null,
  )?.id;
  return (
    <>
      <div className="space-y-4">
        {options.map((o) => (
          <div key={o.id}>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span
                className={`font-bold flex items-center gap-1.5 ${o.id === leadId ? "text-primary" : "text-stone-700 dark:text-stone-200"}`}
              >
                {o.id === myOptionId && (
                  <span className="material-symbols-outlined text-[16px] filled-icon text-primary">check_circle</span>
                )}
                {o.label}
              </span>
              <span className="font-bold text-stone-500 dark:text-stone-400">{o.percentage}%</span>
            </div>
            <div className="h-2 w-full bg-stone-100 dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${o.id === leadId ? "bg-primary" : "bg-stone-400 dark:bg-stone-600"}`}
                style={{ width: `${o.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-stone-400 font-medium mt-6 text-center">
        {totalVotes} {totalVotes === 1 ? "member has" : "members have"} voted
      </p>
    </>
  );
}

export default function PollWidget({
  results,
  userVoteOptionId,
  isSignedIn,
}: {
  results: PollResults | null;
  userVoteOptionId: string | null;
  isSignedIn: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [voted, setVoted] = useState<boolean>(userVoteOptionId !== null);
  const [myOptionId, setMyOptionId] = useState<string | null>(userVoteOptionId);
  const [options, setOptions] = useState<OptionResult[]>(results?.options ?? []);
  const [totalVotes, setTotalVotes] = useState<number>(results?.totalVotes ?? 0);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!results) {
    return (
      <CardShell>
        <Header badge={null} />
        <div className="text-center py-6">
          <span className="material-symbols-outlined text-5xl text-stone-300 dark:text-stone-600">poll</span>
          <p className="text-stone-500 dark:text-stone-400 font-medium mt-2">
            No active poll right now — check back soon.
          </p>
        </div>
      </CardShell>
    );
  }

  const closed = results.poll.status === "closed";
  const badge = closed ? "Closed" : closesBadge(results.poll.closes_at);

  if (closed || voted) {
    return (
      <CardShell>
        <Header badge={badge} />
        <Results options={options} totalVotes={totalVotes} myOptionId={myOptionId} />
      </CardShell>
    );
  }

  const handleSubmit = () => {
    if (!selected) return;
    setError(null);
    // optimistic update
    const prevOptions = options;
    const prevTotal = totalVotes;
    setOptions((opts) =>
      opts.map((o) => (o.id === selected ? { ...o, voteCount: o.voteCount + 1 } : o)),
    );
    const newTotal = totalVotes + 1;
    setOptions((opts) =>
      opts.map((o) => ({ ...o, percentage: newTotal > 0 ? Math.round((o.voteCount / newTotal) * 100) : 0 })),
    );
    setTotalVotes(newTotal);
    setMyOptionId(selected);
    setVoted(true);

    startTransition(async () => {
      const res = await submitVote(results.poll.id, selected);
      if (res.error) {
        // revert
        setVoted(false);
        setMyOptionId(null);
        setSelected(null);
        setOptions(prevOptions);
        setTotalVotes(prevTotal);
        setError(VOTE_ERRORS[res.error] ?? "Something went wrong.");
      }
    });
  };

  return (
    <CardShell>
      <Header badge={badge} />
      <div className="space-y-3">
        {options.map((o) => (
          <button
            key={o.id}
            onClick={() => setSelected(o.id)}
            className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left ${
              selected === o.id
                ? "bg-primary/5 border-primary/40"
                : "bg-stone-50 dark:bg-surface-dark-dim border-stone-100 dark:border-white/5 hover:bg-primary/5 hover:border-primary/30"
            }`}
          >
            <span className="font-bold text-stone-700 dark:text-stone-200">{o.label}</span>
            <span
              className={`size-5 rounded-full border-2 transition-all ${
                selected === o.id ? "border-primary bg-primary" : "border-stone-300 dark:border-stone-600"
              }`}
            />
          </button>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm font-medium mt-3">{error}</p>}

      {isSignedIn ? (
        <button
          onClick={handleSubmit}
          disabled={!selected || isPending}
          className="mt-5 w-full py-3 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
        >
          {isPending ? (
            <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
          ) : (
            "Submit Vote"
          )}
        </button>
      ) : (
        selected && (
          <p className="mt-5 text-center text-sm font-bold text-stone-500">
            <Link href="/login?next=/hub" className="text-primary hover:underline">
              Sign in
            </Link>{" "}
            to cast your vote.
          </p>
        )
      )}
    </CardShell>
  );
}
