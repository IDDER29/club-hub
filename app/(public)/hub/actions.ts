"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type SubmitVoteResult = { success?: true; error?: string };

export async function submitVote(
  pollId: string,
  optionId: string,
): Promise<SubmitVoteResult> {
  if (!pollId || !optionId) return { error: "invalid_request" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "unauthenticated" };

  // Profile hydration safety-net (in case the signup trigger didn't fire).
  await supabase
    .from("profiles")
    .upsert(
      {
        id: user.id,
        email: user.email,
        full_name: (user.user_metadata?.full_name as string) ?? null,
        avatar_url: (user.user_metadata?.avatar_url as string) ?? null,
      },
      { onConflict: "id" },
    );

  // Poll must still be open.
  const { data: poll } = await supabase
    .from("polls")
    .select("status")
    .eq("id", pollId)
    .maybeSingle();
  if (!poll || poll.status !== "open") return { error: "poll_closed" };

  // Option must belong to the poll.
  const { data: option } = await supabase
    .from("poll_options")
    .select("id")
    .eq("id", optionId)
    .eq("poll_id", pollId)
    .maybeSingle();
  if (!option) return { error: "invalid_option" };

  const { error } = await supabase
    .from("poll_votes")
    .insert({ poll_id: pollId, option_id: optionId, user_id: user.id });

  if (error) {
    if (error.code === "23505") return { error: "already_voted" };
    return { error: "db_error" };
  }

  revalidatePath("/hub");
  revalidatePath("/admin/polls");
  return { success: true };
}
