"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { closePoll } from "./actions";
import type { PollResults } from "@/lib/polls/queries";

export default function PollCard({ data }: { data: PollResults }) {
  const { poll, options, totalVotes } = data;
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const closed = poll.status === "closed";
  const leadId = options.reduce<string | null>(
    (lead, o) =>
      lead === null || o.voteCount > (options.find((x) => x.id === lead)?.voteCount ?? -1)
        ? o.id
        : lead,
    null,
  );

  const handleClose = () => {
    setError(null);
    startTransition(async () => {
      const res = await closePoll(poll.id);
      if (res.error) setError(res.error);
      else router.refresh();
    });
  };

  return (
    <div className="bg-stone-900 dark:bg-[#1c1917] rounded-[2.5rem] p-8 md:p-10 text-white relative overflow-hidden">
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          {closed ? (
            <span className="text-xs font-bold uppercase tracking-wide bg-white/10 px-3 py-1.5 rounded-full">
              Closed
            </span>
          ) : (
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide bg-green-500/20 text-green-300 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Live Now
            </span>
          )}
          {poll.closes_at && (
            <span className="text-xs font-medium text-white/60">
              Closes {new Date(poll.closes_at).toLocaleDateString()}
            </span>
          )}
        </div>

        <h2 className="text-2xl md:text-3xl font-black mb-8 leading-tight">{poll.question}</h2>

        <div className="space-y-4">
          {options.map((o) => (
            <div key={o.id}>
              <div className="flex items-center justify-between mb-1.5 text-sm">
                <span className={`font-bold ${o.id === leadId ? "text-primary" : "text-white/70"}`}>
                  {o.label}
                </span>
                <span className="font-bold text-white/80">{o.percentage}%</span>
              </div>
              <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${o.id === leadId ? "bg-primary" : "bg-stone-500"}`}
                  style={{ width: `${o.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-8">
          <p className="text-sm font-medium text-white/60">{totalVotes} votes</p>
          {!closed && (
            <button
              onClick={handleClose}
              disabled={isPending}
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors disabled:opacity-60 flex items-center gap-2"
            >
              {isPending ? (
                <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                  Close Poll
                </>
              )}
            </button>
          )}
        </div>
        {error && <p className="text-red-300 text-sm font-bold mt-3">{error}</p>}
      </div>
    </div>
  );
}
