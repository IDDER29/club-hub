import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";

/**
 * Service-role client that bypasses RLS. SERVER-ONLY — never import in a client component.
 * Used only for admin operations that genuinely need to bypass RLS. Prefer the RLS-enforced
 * server client (lib/supabase/server.ts) wherever possible.
 */
export function createAdminClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
