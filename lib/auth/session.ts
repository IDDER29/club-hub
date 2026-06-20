import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { User } from "@supabase/supabase-js";

/** Current authenticated user (or null) for Server Components / Actions. */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

/** Display fields derived from the user's auth metadata. */
export function userDisplay(user: User) {
  return {
    name:
      (user.user_metadata?.full_name as string | undefined) ??
      user.email ??
      "Member",
    email: user.email ?? "",
    avatarUrl: (user.user_metadata?.avatar_url as string | undefined) ?? null,
  };
}
