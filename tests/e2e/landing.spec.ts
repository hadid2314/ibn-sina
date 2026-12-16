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
    await expect(page.getByText("Reading is free, with no account.")).toBeVisible();
    await expect(page.getByText("When the screens go dark")).toHaveCount(0);
    await expect(page.getByText(/Illustrative, not to scale/)).toHaveCount(0);
    await expect(page.getByText("Ibn Sina")).toHaveCount(0);
    await page.getByRole("main").getByRole("link", { name: "Start learning" }).first().click();
    await expect(page).toHaveURL(/\/systems$/);
    await expect(page.getByRole("link", { name: /Gastro/ }).first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("every system is on the front page and lights up on hover", async ({ page }) => {
    // Start the 3D background still so software-rendered CI browsers stay responsive.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const grid = page.locator("#systems .sys-grid");
    await expect(grid.getByRole("link")).toHaveCount(24);
    await expect(grid).not.toContainText(/conditions|presentations/i);
    await expect(page.getByText("Start here")).toHaveCount(0);
    const card = grid.getByRole("link").nth(6);
    // Centre the card so the fixed header cannot sit between the pointer and the card.
    await card.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.mouse.move(0, 0);
    const before = await card.evaluate((el) => getComputedStyle(el).borderColor);
    await card.hover();
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).borderColor)).not.toBe(before);
    await grid.getByRole("link", { name: /Gastrointestinal tract/ }).click();
    await expect(page).toHaveURL(/\/systems\/gi$/);
  });

  test("it is free, has a placement pal, films and an education-only disclaimer", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).not.toContainText(/£|\$|€|waitlist/i);
    await expect(page.locator("#placement").getByRole("heading", { name: "Your placement pal" })).toBeVisible();
    await expect(page.locator("#placement")).toContainText("Sign in to keep your progress and your patient log safe");
    await expect(page.locator("#placement").getByRole("link", { name: "Open the patient log" })).toHaveAttribute("href", "/patient-log");
    await expect(page.locator("#watch").getByText("Coming soon")).toHaveCount(4);
    await expect(page.locator(".cine-disclaimer")).toContainText("For education only.");
    await expect(page.locator(".cine-disclaimer")).toContainText("not medical advice");
    await expect(page.locator("#about").getByRole("heading", { name: "About" })).toBeVisible();
    await expect(page.locator("#about")).toContainText("Seven and a half years of medical school");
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
