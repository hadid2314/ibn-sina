import { createBrowserClient } from "@supabase/ssr";
import { accountsOn, supabaseKey, supabaseUrl } from "@/lib/auth/config";

/** Supabase client for Client Components (auth, reading progress, notes). Null until accounts are switched on. */
export function createClient() {
  if (!accountsOn) return null;
  return createBrowserClient(supabaseUrl, supabaseKey);
}

export const supabaseConfigured = accountsOn;
