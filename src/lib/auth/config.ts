/**
 * Which sign-in routes are switched on in this copy of the site.
 *
 * Accounts are optional. Every chapter, practice question and progress record
 * works without one. Nothing here is switched on until the editor creates a
 * Supabase project and fills in `.env.local` (see docs/accounts.md).
 *
 * NEXT_PUBLIC_* values are inlined at build time, so each is read by name.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True once a Supabase project is connected. Email sign-up needs only this. */
export const accountsOn = Boolean(supabaseUrl && supabaseKey);

export type Provider = "google" | "apple";

const listed = (process.env.NEXT_PUBLIC_AUTH_PROVIDERS ?? "")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

/**
 * Google and Apple stay off until the editor has registered the site with each
 * company, pasted the keys into Supabase, and listed the provider in
 * NEXT_PUBLIC_AUTH_PROVIDERS. Apple needs a paid Apple Developer Program
 * membership, so it is never switched on by default.
 */
export const providerOn = (p: Provider) => accountsOn && listed.includes(p);

/** Membership tiers. No prices are set and no payment is taken. */
export type Tier = "reader" | "member" | "scholar";

/** Only paths on this site may follow a sign-in, so a link cannot send someone elsewhere. */
export function safeNext(next: string | null | undefined, fallback = "/account") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
