/**
 * Facts the privacy policy, terms and accuracy notice rely on, kept in one place so the three pages agree.
 * Written 2026-12-19 by Claude for the editor's review. Not reviewed by a lawyer: see docs/legal.md.
 */

/** Who runs the site and is responsible for the data (the "controller" under UK GDPR). */
export const owner = {
  site: "The Foundations of Pathophysiology",
  person: "Shumiile J. Chishty",
  where: "England",
  /** Public contact address for privacy and correction requests. Set NEXT_PUBLIC_CONTACT_EMAIL; until then readers are sent to shumiile.com. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  fallbackContact: "https://shumiile.com",
};

/** ISO date the wording below last changed. Update it whenever a legal page changes. */
export const legalUpdated = "2026-12-19";

/** Companies that handle readers' data for us. Keep in step with the real setup (docs/accounts.md). */
export const processors = [
  {
    name: "Supabase, Inc.",
    does: "runs sign-in, sends sign-in and confirmation emails, and stores your account and the items you save",
    where: "Account data is stored in Supabase's London region (eu-west-2).",
    link: "https://supabase.com/privacy",
  },
  {
    name: "Vercel, Inc.",
    does: "hosts the website and keeps short-lived request logs (such as IP address, browser type and the page asked for) to deliver and protect it",
    where: "Vercel is based in the United States and may handle requests outside the UK.",
    link: "https://vercel.com/legal/privacy-policy",
  },
] as const;

/** What a signed-in reader's account holds, in plain words (matches supabase/migrations user_store keys). */
export const savedItems = [
  "your email address and how you signed in",
  "when the account was created and last signed in",
  "your progress: which pages you have studied, your answers to practice questions, your confidence ratings and review dates",
  "your notes, notebook and Patient log entries",
  "questions you saved in the enquiry tab",
  "your chosen reading level",
] as const;
