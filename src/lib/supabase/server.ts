import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { accountsOn, supabaseKey, supabaseUrl } from "@/lib/auth/config";

/** Supabase client for Server Components, Route Handlers and Server Actions. Null until accounts are switched on. */
export async function createClient() {
  if (!accountsOn) return null;
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: cookies are refreshed by the proxy instead.
        }
      },
    },
  });
}
