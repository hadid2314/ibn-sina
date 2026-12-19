# Privacy, terms and accuracy pages

Added 2026-12-19 when the editor asked for the site to go fully public at foundations.shumiile.com with accounts for progress tracking.

| Route | What it covers |
| --- | --- |
| `/privacy` | UK GDPR privacy notice: controller, what an account holds, lawful bases, processors (Supabase, Vercel), cookies and storage, retention, rights, ICO complaint, age 16+. |
| `/terms` | Terms of use: education only, not medical advice, unreviewed content, account rules, fair use (no patient-identifiable data), ownership, liability, law of England and Wales. |
| `/accuracy` | Plain statement that content may not be accurate yet, that clinician review is beginning, and how to report errors. |

Shared facts live in `src/content/legal.ts`; the three pages, footers (`SiteFoot`, landing footer) and the sign-up form link to each other.

## Rights built into the site

- Account page: **Download my data** (JSON of the account's saved items plus this browser's copy) and **Delete my account** (calls `public.delete_own_account()`, `supabase/migrations/20261219150000_delete_own_account.sql`; deleting the auth user cascades to `user_store`).

## Keep in step

- If a processor, region or sign-in method changes (for example Google sign-in, or a custom email sender), update `processors` in `src/content/legal.ts` and the `legalUpdated` date.
- Contact: set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel. Until then the pages send readers to shumiile.com.

## Not done here (editor's decisions)

- The wording was drafted by Claude, not a lawyer. Have it checked before the site grows beyond a small pilot.
- Data protection fee: check whether one is owed with the ICO's self-assessment at https://ico.org.uk/fee-self-assessment.
- Inactive accounts are kept until deleted; no automatic expiry has been chosen.
