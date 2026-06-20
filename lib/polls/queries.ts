import { createClient } from "@/lib/supabase/server";
import type { Poll } from "@/lib/types/database";

export type OptionResult = {
  id: string;
  label: string;
  position: number;
  voteCount: number;
  percentage: number;
};

export type PollResults = {
  poll: Poll;
  options: OptionResult[];
  totalVotes: number;
};

type RawOption = { id: string; label: string; position: number; poll_id: string };
type RawCount = { poll_id: string; option_id: string; vote_count: number | null };

function compute(
  options: RawOption[],
  counts: RawCount[],
): { options: OptionResult[]; totalVotes: number } {
  const countById = new Map<string, number>();
  for (const c of counts) countById.set(c.option_id, c.vote_count ?? 0);
  const totalVotes = options.reduce((s, o) => s + (countById.get(o.id) ?? 0), 0);
  const results = options
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((o) => {
      const voteCount = countById.get(o.id) ?? 0;
      return {
        id: o.id,
        label: o.label,
        position: o.position,
        voteCount,
        percentage: totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0,
      };
    });
  return { options: results, totalVotes };
}

/** The most recently created open poll with computed results, or null. */
export async function fetchOpenPoll(): Promise<PollResults | null> {
  const supabase = await createClient();
  const { data: poll } = await supabase
    .from("polls")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!poll) return null;

  const [{ data: options }, { data: counts }] = await Promise.all([
    supabase.from("poll_options").select("id, label, position, poll_id").eq("poll_id", poll.id),
    supabase.from("poll_vote_counts").select("poll_id, option_id, vote_count").eq("poll_id", poll.id),
  ]);

  const { options: results, totalVotes } = compute(
    (options ?? []) as RawOption[],
    (counts ?? []) as RawCount[],
  );
  return { poll, options: results, totalVotes };
}

/** The current user's chosen option_id for a poll, or null. */
export async function fetchUserVote(
  pollId: string,
  userId: string,
): Promise<string | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("poll_votes")
    .select("option_id")
    .eq("poll_id", pollId)
    .eq("user_id", userId)
    .maybeSingle();
  return data?.option_id ?? null;
}

/** All polls (newest first), each with computed results. Admin use. */
export async function fetchAdminPolls(): Promise<PollResults[]> {
  const supabase = await createClient();
  const { data: polls } = await supabase
    .from("polls")
    .select("*")
    .order("created_at", { ascending: false });
  if (!polls || polls.length === 0) return [];

  const pollIds = polls.map((p) => p.id);
  const [{ data: options }, { data: counts }] = await Promise.all([
    supabase.from("poll_options").select("id, label, position, poll_id").in("poll_id", pollIds),
    supabase.from("poll_vote_counts").select("poll_id, option_id, vote_count").in("poll_id", pollIds),
  ]);

  const allOptions = (options ?? []) as RawOption[];
  const allCounts = (counts ?? []) as RawCount[];

  return polls.map((poll) => {
    const o = allOptions.filter((x) => x.poll_id === poll.id);
    const c = allCounts.filter((x) => x.poll_id === poll.id);
    const { options: results, totalVotes } = compute(o, c);
    return { poll, options: results, totalVotes };
  });
}
