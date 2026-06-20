"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/auth/isAdmin";

export type CreatePollResult = { pollId?: string; error?: string };

export async function createPoll(formData: FormData): Promise<CreatePollResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAdmin(user)) return { error: "You don't have admin access." };

  const question = (formData.get("question") as string)?.trim() ?? "";
  const closesAtRaw = (formData.get("closesAt") as string)?.trim() ?? "";
  const options = formData
    .getAll("options")
    .map((o) => (o as string).trim())
    .filter(Boolean);

  if (!question) return { error: "Question is required." };
  if (options.length < 2) return { error: "Add at least two options." };
  if (options.length > 10) return { error: "Maximum 10 options." };

  let closesAt: string | null = null;
  if (closesAtRaw) {
    const d = new Date(closesAtRaw);
    if (Number.isNaN(d.getTime())) return { error: "Invalid close date." };
    if (d.getTime() <= Date.now()) return { error: "Close date must be in the future." };
    closesAt = d.toISOString();
  }

  const { data: poll, error: pollErr } = await supabase
    .from("polls")
    .insert({ question, status: "open", closes_at: closesAt, created_by: user.id })
    .select("id")
    .single();
  if (pollErr || !poll) return { error: "Failed to create poll." };

  const { error: optErr } = await supabase.from("poll_options").insert(
    options.map((label, i) => ({ poll_id: poll.id, label, position: i })),
  );
  if (optErr) return { error: "Failed to save poll options." };

  revalidatePath("/admin/polls");
  revalidatePath("/hub");
  return { pollId: poll.id };
}

export async function closePoll(pollId: string): Promise<{ success?: true; error?: string }> {
  if (!pollId) return { error: "Missing poll id." };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAdmin(user)) return { error: "You don't have admin access." };

  const { error } = await supabase
    .from("polls")
    .update({ status: "closed" })
    .eq("id", pollId);
  if (error) return { error: "Failed to close poll." };

  revalidatePath("/admin/polls");
  revalidatePath("/hub");
  return { success: true };
}
