import { expect, test } from "@playwright/test";

/**
 * Full email sign-up against a local Supabase stack (`npx supabase start`),
 * reading the confirmation email from its Mailpit inbox. Skipped unless
 * SUPABASE_LOCAL=1 and the app was built with the local keys in .env.local.
 */
const mailpit = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";

test.skip(!process.env.SUPABASE_LOCAL, "needs a local Supabase stack");
test.describe.configure({ mode: "serial" });

async function confirmationLink(email: string) {
  for (let i = 0; i < 30; i++) {
    const res = await fetch(`${mailpit}/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`);
    const { messages } = (await res.json()) as { messages: { ID: string }[] };
    if (messages?.length) {
      const msg = (await (await fetch(`${mailpit}/api/v1/message/${messages[0].ID}`)).json()) as { HTML: string; Text: string };
      const href = /href="([^"]+)"/.exec(msg.HTML)?.[1] ?? /(http\S+verify\S+)/.exec(msg.Text)?.[1];
      if (href) return href.replace(/&amp;/g, "&");
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("no confirmation email arrived");
}

test("email sign-up, confirmation, sign-out and sign-in", async ({ page }, info) => {
  const email = `reader-${info.project.name}-${Date.now()}@example.test`;
  const password = "correct horse battery";

  await page.goto("/join");
  await expect(page.getByRole("button", { name: /Sign up with Google/ })).toBeDisabled();
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Create free account" }).click();
  await expect(page.getByText(`Check ${email} for a link`)).toBeVisible();

  await page.goto(await confirmationLink(email));
  await expect(page).toHaveURL(/\/account$/);
  await expect(page.getByText(email)).toBeVisible();
  await expect(page.getByText("Free account")).toBeVisible();

  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("link", { name: "Join free" }).first()).toBeVisible();

  await page.goto("/signin");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("wrong password");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByText("That email and password do not match an account.")).toBeVisible();
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/account$/);
  await expect(page.getByText(email)).toBeVisible();
});

test("signing in keeps the patient log and progress in the account, across browsers", async ({ page, browser }, info) => {
  const email = `sync-${info.project.name}-${Date.now()}@example.test`;
  const password = "correct horse battery";
  await page.goto("/join");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Create free account" }).click();
  await page.goto(await confirmationLink(email));
  await expect(page).toHaveURL(/\/account$/);

  await page.goto("/patient-log");
  await page.locator("#log-noticed").fill("Man in his 60s, sob, sats 90%");
  await page.getByRole("button", { name: "Save to my log" }).click();
  await expect(page.locator(".diary-list > li")).toHaveCount(1);
  await page.waitForTimeout(2000); // the save to the account is debounced

  // A fresh browser with nothing stored: sign in and the log comes back.
  const other = await browser.newContext();
  const p2 = await other.newPage();
  await p2.goto("/signin");
  await p2.getByLabel("Email").fill(email);
  await p2.getByLabel("Password").fill(password);
  await p2.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(p2).toHaveURL(/\/account$/);
  await p2.goto("/patient-log");
  await expect(p2.locator(".diary-list > li")).toHaveCount(1);
  await expect(p2.locator(".diary-list > li")).toContainText("sats 90%");
  await other.close();
});
