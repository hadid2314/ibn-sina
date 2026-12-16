import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

/**
 * The front door. Accounts are switched off in CI (no Supabase keys), so these
 * tests check the anonymous route and that sign-up says so plainly.
 * tests/e2e/auth-mock.spec.ts covers the switched-on flow against a fake server.
 */
test.describe("landing page", () => {
  test("opens on the question and reaches the atlas without an account", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: /Every symptom has a mechanism/ })).toBeVisible();
    await expect(page.getByText("No account is needed to read.")).toBeVisible();
    await page.getByRole("main").getByRole("link", { name: "Enter the atlas" }).first().click();
    await expect(page).toHaveURL(/\/atlas$/);
    await expect(page.getByRole("link", { name: /Gastroenterology/ }).first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("shelves link to real study pages and counts come from the content", async ({ page }) => {
    await page.goto("/");
    const start = page.getByRole("region", { name: "Start here" });
    await expect(start.getByRole("link")).toHaveCount(4);
    await start.getByRole("link", { name: /Acute pancreatitis/ }).click();
    await expect(page).toHaveURL(/\/gastro\/acute-pancreatitis$/);
  });

  test("membership shows no prices and no payment", async ({ page }) => {
    await page.goto("/#membership");
    const tiers = page.locator("#membership");
    await expect(tiers.getByRole("heading", { name: "Scholar" })).toBeVisible();
    await expect(tiers.getByText("Price not yet set")).toBeVisible();
    await expect(tiers).not.toContainText(/£|\$|€/);
  });

  test("the background can be paused, and starts still for reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Play background" })).toBeVisible();
    await page.getByRole("button", { name: "Play background" }).click();
    await expect(page.getByRole("button", { name: "Pause background" })).toBeVisible();
  });

  test("no sideways scrolling at narrow widths", async ({ page }) => {
    for (const width of [320, 375, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(extra, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test("has no automatically detectable accessibility violations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expectNoA11yViolations(page);
  });
});

test.describe("sign-up screens with accounts switched off", () => {
  test("join says accounts are off and points back to the atlas", async ({ page }) => {
    await page.goto("/join");
    await expect(page.getByRole("heading", { name: "Create your free account" })).toBeVisible();
    await expect(page.getByText("Accounts are not switched on in this preview yet.")).toBeVisible();
    await expect(page.getByRole("button", { name: /Sign up with Google/ })).toBeDisabled();
    await expect(page.getByRole("button", { name: /Sign up with Apple/ })).toBeDisabled();
    await expect(page.getByLabel("Email")).toBeDisabled();
  });

  test("the Scholar link ticks the waitlist box", async ({ page }) => {
    await page.goto("/join?tier=scholar");
    await expect(page.getByRole("checkbox", { name: /Scholar waitlist/ })).toBeChecked();
  });

  test("sign-in and account pages pass accessibility checks", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/join", "/signin", "/account", "/auth/error"]) {
      await page.goto(path);
      await expectNoA11yViolations(page);
    }
  });

  test("a sign-in link that cannot be used lands on a clear explanation", async ({ page }) => {
    await page.goto("/auth/callback?code=nope");
    await expect(page).toHaveURL(/\/auth\/error/);
    await expect(page.getByRole("heading", { name: "That link did not work" })).toBeVisible();
  });
});
