import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { accountsOn, supabaseKey, supabaseUrl } from "@/lib/auth/config";

/**
 * Keeps a signed-in reader's session cookie fresh. Does nothing until accounts
 * are switched on, and never blocks a page: every chapter stays open to
 * anonymous readers.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (!accountsOn) return response;

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  // Validates and, if needed, refreshes the session. Keep nothing between this and the return.
  await supabase.auth.getClaims();
  return response;
}

export const config = {
  // Only the account pages need a fresh session; the atlas itself never does.
  matcher: ["/account/:path*", "/auth/:path*"],
};
