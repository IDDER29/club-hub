import "server-only";
import type { User } from "@supabase/supabase-js";

/** Parsed, trimmed admin allowlist from ADMIN_EMAILS (comma-separated). */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * True only when the user's email is in the ADMIN_EMAILS allowlist.
 * Defaults to false on missing user/email/env — fail closed.
 */
export function isAdmin(user: User | null | undefined): boolean {
  const email = user?.email?.trim().toLowerCase();
  if (!email) return false;
  return adminEmails().includes(email);
}
