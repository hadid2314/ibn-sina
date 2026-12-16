import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth/config";

/**
 * Where Google, Apple and email confirmation links return. Turns the one-time
 * code (or email token) into a session cookie, then sends the reader on.
 */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const next = safeNext(url.searchParams.get("next"));
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  // Send the reader back to the host they actually used, so the new session cookie is on the same site.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
  const proto = request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  const origin = `${proto}://${host}`;
  const fail = (reason: string) => NextResponse.redirect(new URL(`/auth/error?reason=${encodeURIComponent(reason)}`, origin));

  const supabase = await createClient();
  if (!supabase) return fail("off");

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return fail("link");
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (error) return fail("link");
  } else {
    return fail(url.searchParams.get("error") ? "provider" : "link");
  }
  return NextResponse.redirect(new URL(next, origin));
}
