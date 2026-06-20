"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/** Cancel one of the current user's RSVPs. RLS (`rsvps: own update`) enforces ownership. */
export async function cancelRsvp(formData: FormData): Promise<void> {
  const rsvpId = formData.get("rsvpId") as string;
  if (!rsvpId) return;
  const supabase = await createClient();
  await supabase.from("rsvps").update({ status: "cancelled" }).eq("id", rsvpId);
  revalidatePath("/hub/my-rsvps");
}
