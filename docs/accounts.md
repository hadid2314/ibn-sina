# Landing page, accounts and membership

## What exists

| Route | What it is |
| --- | --- |
| `/` | Dark landing page, centred: "Know the what. Master the why.", 3D glass red-cell scene, all 24 systems (hover lights up), "The problem" (screens go dark) with cited sources, placement pal (Patient log), videos coming soon, "Now showing", the method, education-only disclaimer. |
| `/atlas` | The former home page (specialty list). The explorer header's brand link now goes here. |
| `/join`, `/signin` | Sign-up and sign-in: Google, Apple, email and password, and an emailed sign-in link. |
| `/account` | Signed-in reader: email, how they signed in, sign out. |
| `/auth/callback` | Turns a Google, Apple or email-confirmation code into a session cookie. |
| `/auth/error` | Plain explanation when a link has expired or sign-in was cancelled. |

Code: `src/app/page.tsx` and `src/app/landing.css` (scoped to `.cine`), `src/components/landing/`, `src/components/auth/`, `src/lib/auth/config.ts`, `src/proxy.ts` (Next 16's name for middleware; refreshes the session on `/account` and `/auth/*` only).

## Rules kept

- Reading never needs an account. Every chapter, practice question and progress record works anonymously. The landing page says so under the buttons.
- No numbers are invented. Topic counts come from `catalogue.ts` and `topics/index.ts`. There are no testimonials, user counts or ratings.
- It is free. The editor decided on 2026-12-16 to drop the planned paid tier and waitlist: reading is free without an account, and a free account keeps your place. Taking payments would need the editor's approval first.
- The account stores only email and sign-in method. No database tables were added. Progress, notes and the patient log stay in the browser. The forms warn readers never to enter patient details.
- With no keys set, sign-up screens say "Accounts are not switched on in this preview yet" and every control is disabled.

## The 3D scene

`GlassScene.tsx` draws red cells with three.js `MeshPhysicalMaterial` transmission. The outline is a lathe of the Evans and Fung (1972) resting-erythrocyte thickness profile, scaled to radius 1. Sizes, spacing and drift speed are decorative, not to scale, and the hero caption says so. It starts still when the reader prefers reduced motion, stops drawing off screen, and has a Pause background button. Without WebGL a static dark backdrop stays.

## Switching accounts on

### 1. Email (free)

Option A, a hosted project: create a free project at supabase.com (the free plan is enough for a private pilot). In **Authentication > URL configuration** set Site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` to Redirect URLs. Copy the project URL and publishable key into `.env.local` (template: `.env.example`) and restart `npm run dev`.

Option B, fully local (needs Docker Desktop): `npx supabase start` uses `supabase/config.jsonc`, which already allows the callback URLs and requires email confirmation. It prints a URL and publishable key for `.env.local`. Confirmation emails land in the local Mailpit inbox at http://127.0.0.1:54324, not a real mailbox.

The hosted free plan's built-in email sender is rate-limited and meant for testing. Before real students sign up, connect your own SMTP sender in **Authentication > Emails**.

### 2. Google (free)

1. Google Cloud console: create an OAuth client of type "Web application".
2. Authorised redirect URI: the callback Supabase shows in **Authentication > Sign In / Providers > Google** (it looks like `https://<project>.supabase.co/auth/v1/callback`).
3. Paste the client ID and secret into that Supabase page and enable Google.
4. Add `google` to `NEXT_PUBLIC_AUTH_PROVIDERS` in `.env.local`, restart.

The consent screen needs an app name and support email. Keep it in "Testing" and add your own Google account as a test user while the pilot is private.

### 3. Apple (paid)

Sign in with Apple on the web needs a paid **Apple Developer Program** membership (Apple lists it at US$99 a year, or the local equivalent). Do not enrol on the project's behalf without the editor's approval. Once enrolled, follow Supabase's guide (https://supabase.com/docs/guides/auth/social-login/auth-apple?platform=web): create an App ID and a Services ID, register the Supabase callback URL, create a Sign in with Apple key, and generate the client secret. Apple's client secret expires after six months at most, so put a renewal date in the calendar. Then add `apple` to `NEXT_PUBLIC_AUTH_PROVIDERS`.

## Tests

- `tests/e2e/landing.spec.ts`: anonymous route to the atlas, no "Ibn Sina" on the page, 24 system cards that light up, four linked sources and the caveat in "The problem", placement pal, film cards, disclaimer, no prices or waitlist, pause and reduced motion, no sideways scrolling at 320 to 1440 px, axe checks on every new page, a bad link lands on `/auth/error`.
- `tests/e2e/auth-local.spec.ts`: real email sign-up, confirmation from Mailpit, sign out, wrong password message, sign in. Runs only with a local stack:

```
npx supabase start
# put the printed URL and publishable key in .env.local, then
SUPABASE_LOCAL=1 npm run test:e2e -- auth-local
```

Passed on 2026-12-16 against Supabase CLI 3.6.0 in the cloud session. Google and Apple were not tested: they need the editor's own accounts.

## Not done yet

- Account deletion from the account page (needs a server route with the secret key). Add before accounts open to anyone outside the pilot.
- Syncing progress and the patient log to the account. Described as planned on the landing page.
- Password reset by email beyond the "email me a sign-in link" option.
- A privacy notice and terms. Needed before any public sign-up (UK GDPR).

## "The problem" section: sources

Heading: "When the screens go dark, you are what is left." Figures checked 2026-12-16: the NHS England page was read in full; the papers through their PubMed abstracts only. Study size and setting sit beside each number on the page.

| Claim on the page | Source |
| --- | --- |
| 814 planned operations and 900 outpatient appointments postponed in the week of 3–9 June 2024 after the Synnovis ransomware attack; south-east London pathology at about 10% of normal capacity | NHS England London, "Synnovis ransomware cyber attack: weekly data". https://www.england.nhs.uk/london/synnovis-ransomware-cyber-attack/weekly-data/ |
| About 795,000 Americans die or are permanently disabled each year after diagnostic error (range 598,000 to 1,023,000); five diseases account for about 39% | Newman-Toker DE et al. Burden of serious harms from diagnostic error in the USA. BMJ Qual Saf. 2024;33(2):109-120. doi:10.1136/bmjqs-2021-014130 |
| Cognitive factors in 74% of 100 diagnostic errors; premature closure commonest; faulty knowledge uncommon; system factors in 65% | Graber ML, Franklin N, Gordon R. Diagnostic error in internal medicine. Arch Intern Med. 2005;165(13):1493-9. doi:10.1001/archinte.165.13.1493 |
| Learning new related diseases: 0.72 (basic science first) vs 0.63, 51 pre-clerkship students, randomised | Mylopoulos M, Woods N. Med Educ. 2014;48(7):667-73. doi:10.1111/medu.12426 |

The caveat on the page says these figures show what is at stake and do not prove the site prevents error. Guidelines are described as the best evidence, which we follow; the mechanism explains them and helps when the usual tools are unavailable. Never present guidance as optional.

## Other landing sections (round 3)
- Systems grid: all 24 MLA systems, each card lights up in copper on hover or keyboard focus.
- Placement pal: free account plus the Patient log (`/patient-log`; `/curiosity` still works), with the no-identifiers rule.
- Watch the mechanism: four "Coming soon" film cards for the condition videos the editor is making.
- Footer: education-only disclaimer in fine print.

## Saving progress and the patient log to an account
Signed-in readers' progress, patient log, Curiosity notebook and level are copied to the `user_store` table (one row per item, row-level security so each reader sees only their own). Migration: `supabase/migrations/20261216230000_user_store.sql`; apply it to the hosted project before switching accounts on (`npx supabase db push`). Logic in `src/lib/sync.ts`: an item untouched in this browser since the last sync takes the account copy; otherwise the two are merged (log entries by id, progress topics by latest review). Tested end to end against a local stack in `tests/e2e/auth-local.spec.ts`.
