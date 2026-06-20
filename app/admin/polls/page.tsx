import { fetchAdminPolls } from "@/lib/polls/queries";
import PollsPageHeader from "./PollsPageHeader";
import PollCard from "./PollCard";
import PollHistory from "./PollHistory";

export default async function PollsPage() {
  const polls = await fetchAdminPolls();
  const activePoll = polls.find((p) => p.poll.status === "open") ?? null;
  const closedPolls = polls.filter((p) => p.poll.status === "closed");
  const totalVotes = polls.reduce((s, p) => s + p.totalVotes, 0);

  return (
    <div className="max-w-5xl mx-auto">
      <PollsPageHeader />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 sm:p-5 border border-stone-200 dark:border-white/5 shadow-card">
          <p className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">{polls.length}</p>
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-stone-400 mt-1">Total Polls</p>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 sm:p-5 border border-stone-200 dark:border-white/5 shadow-card">
          <p className="text-2xl sm:text-3xl font-black text-primary">{activePoll ? 1 : 0}</p>
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-stone-400 mt-1">Active</p>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 sm:p-5 border border-stone-200 dark:border-white/5 shadow-card">
          <p className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">{totalVotes}</p>
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-stone-400 mt-1">Total Votes</p>
        </div>
      </div>

      {/* Active poll */}
      <div className="mb-8">
        {activePoll ? (
          <PollCard data={activePoll} />
        ) : (
          <div className="bg-stone-900 dark:bg-[#1c1917] rounded-[2.5rem] p-10 text-center">
            <span className="material-symbols-outlined text-6xl text-stone-600 block mb-4">poll</span>
            <p className="text-stone-400">No active poll. Create one to engage your members.</p>
          </div>
        )}
      </div>

      {/* History */}
      <PollHistory polls={closedPolls} />
    </div>
  );
}
