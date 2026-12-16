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
    await expect(page).toHaveTitle(/The Foundations of Pathophysiology/);
    await expect(page.getByRole("heading", { level: 1, name: /Know the why\.\s*Master the what\./ })).toBeVisible();
    await expect(page.getByText(/No account needed/)).toBeVisible();
    await expect(page.getByText("Ibn Sina")).toHaveCount(0);
    await page.getByRole("main").getByRole("link", { name: "Start learning" }).first().click();
    await expect(page).toHaveURL(/\/systems$/);
    await expect(page.getByRole("link", { name: /Gastro/ }).first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("shelves link to real study pages and counts come from the content", async ({ page }) => {
    await page.goto("/");
    const systemsRow = page.getByRole("region", { name: "Every body system" });
    await expect(systemsRow.getByRole("link")).toHaveCount(24);
    const start = page.getByRole("region", { name: "Start here" });
    await expect(start.getByRole("link")).toHaveCount(4);
    await start.getByRole("link", { name: /Acute pancreatitis/ }).click();
    await expect(page).toHaveURL(/\/gastro\/acute-pancreatitis$/);
  });

  test("the problem section cites real papers by DOI and says what they cannot show", async ({ page }) => {
    await page.goto("/#problem");
    const problem = page.locator("#problem");
    await expect(problem.getByRole("heading", { name: "We learn the what. We forget the why." })).toBeVisible();
    const dois = problem.locator('a[href^="https://doi.org/10."]');
    await expect(dois).toHaveCount(4);
    await expect(problem.getByText(/suggest, rather than prove/)).toBeVisible();
  });

  test("it is free: no prices anywhere on the page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).not.toContainText(/£|\$|€|waitlist/i);
    await expect(page.locator("#free").getByRole("heading", { name: "Every condition. Free to learn." })).toBeVisible();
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
