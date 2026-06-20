"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

/**
 * Starts the Google OAuth flow. `next` is the path to return to after sign-in.
 * Redirects to Google on success; throws (Next redirect) so it never returns.
 */
export async function signInWithGoogle(formData: FormData) {
  const next = (formData.get("next") as string) || "/";
  const supabase = await createClient();

  const redirectTo = `${siteUrl()}/auth/callback?next=${encodeURIComponent(next)}`;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo },
  });

  if (error || !data?.url) {
    redirect("/login?error=oauth_init_failed");
  }

  redirect(data.url);
}

/** Signs the current user out and returns to the home page. */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
