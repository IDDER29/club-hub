import type { PollResults } from "@/lib/polls/queries";

export default function PollHistory({ polls }: { polls: PollResults[] }) {
  return (
    <div className="bg-surface-light dark:bg-surface-dark rounded-[2.5rem] border border-stone-200 dark:border-white/5 p-8 shadow-card">
      <h2 className="font-bold text-lg text-stone-900 dark:text-white mb-4">History</h2>
      {polls.length === 0 ? (
        <p className="text-stone-400 text-center py-8">No past polls yet.</p>
      ) : (
        <div className="divide-y divide-stone-100 dark:divide-white/5">
          {polls.map(({ poll, options, totalVotes }) => {
            const winner = options.reduce<(typeof options)[number] | null>(
              (w, o) => (!w || o.voteCount > w.voteCount ? o : w),
              null,
            );
            return (
              <div key={poll.id} className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="font-bold text-stone-900 dark:text-white truncate">{poll.question}</p>
                  <p className="text-sm text-stone-500 mt-0.5">
                    {winner && totalVotes > 0
                      ? `Winner: ${winner.label} (${winner.percentage}%)`
                      : "No votes"}{" "}
                    · {totalVotes} votes
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-stone-100 dark:bg-white/5 text-stone-500 shrink-0">
                  Completed
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
