# Landing page, accounts and membership

## What exists

| Route | What it is |
| --- | --- |
| `/` | Dark landing page, centred: "Know the why. Master the what.", 3D glass red-cell scene, "The problem" with cited research, shelves of real topics, a "Now showing" billboard, the method, "Free". |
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

- `tests/e2e/landing.spec.ts`: anonymous route to the atlas, no "Ibn Sina" on the page, four DOI-linked sources and the caveat in "The problem", no prices or waitlist, pause and reduced motion, no sideways scrolling at 320 to 1440 px, axe checks on every new page, a bad link lands on `/auth/error`.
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

Every figure is quoted from the paper's abstract, read through PubMed on 2026-12-16. Full texts were not read. Study size and setting sit beside each number on the page.

| Claim on the page | Source |
| --- | --- |
| Basic science test scores: about 40% for students, 25–30% for doctors many years into practice; 15–20% for knowledge unused 25 years or more | Custers EJ, ten Cate OT. Very long-term retention of basic science knowledge in doctors after graduation. Med Educ. 2011;45(4):422-30. doi:10.1111/j.1365-2923.2010.03889.x |
| Diagnostic accuracy one week after learning: 0.52 (mechanism) vs 0.43 (symptom and disease probabilities), 36 undergraduates | Woods NN, Brooks LR, Norman GR. The value of basic science in clinical diagnosis: creating coherence among signs and symptoms. Med Educ. 2005;39(1):107-12. doi:10.1111/j.1365-2929.2004.02036.x |
| Learning new related diseases: 0.72 (basic science first) vs 0.63 (clinical only), 51 pre-clerkship students, randomised, p = 0.05 | Mylopoulos M, Woods N. Preparing medical students for future learning using basic science instruction. Med Educ. 2014;48(7):667-73. doi:10.1111/medu.12426 |
| Wider review: biomedical knowledge helps novices build a coherent picture of disease | Woods NN. Science is fundamental: the role of biomedical knowledge in clinical reasoning. Med Educ. 2007;41(12):1173-7. doi:10.1111/j.1365-2923.2007.02911.x |

The page does not claim that medicine is drifting away from mechanisms over time: none of these papers measures a trend. It says guidelines come first in practice and that pathophysiology explains them, so the page does not suggest guidance is optional.
