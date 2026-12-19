import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

// Privacy policy, terms and accuracy notice (2026-12-19), before the site goes public.
test.describe("site information pages", () => {
  const pages = [
    { path: "/privacy", heading: "Privacy policy", must: ["Information Commissioner", "Supabase", "Vercel", "16 or over"] },
    { path: "/terms", heading: "Terms of use", must: ["not medical advice", "England and Wales", "999"] },
    { path: "/accuracy", heading: "Accuracy and clinical review", must: ["may not be fully accurate yet", "No page has yet been reviewed"] },
  ];

  for (const p of pages) {
    test(`${p.path} says what it must and passes axe`, async ({ page }) => {
      await page.goto(p.path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.heading);
      for (const text of p.must) await expect(page.locator("main")).toContainText(text);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(extra).toBeLessThanOrEqual(0);
      await expectNoA11yViolations(page);
    });
  }

  test("every explorer page footer links to all three", async ({ page }) => {
    await page.goto("/systems");
    const foot = page.getByRole("navigation", { name: "Site information" });
    for (const name of ["Accuracy and clinical review", "Privacy policy", "Terms of use"]) await expect(foot.getByRole("link", { name })).toBeVisible();
    await foot.getByRole("link", { name: "Privacy policy" }).click();
    await expect(page).toHaveURL(/\/privacy$/);
  });

  test("the home page footer and the sign-up form link to them", async ({ page }) => {
    await page.goto("/");
    const foot = page.getByRole("navigation", { name: "Footer" });
    for (const name of ["Accuracy", "Privacy", "Terms"]) await expect(foot.getByRole("link", { name, exact: true })).toBeAttached();
    await page.goto("/join");
    await expect(page.locator("#auth").getByRole("link", { name: "privacy policy" })).toBeAttached();
    await expect(page.locator("#auth").getByRole("link", { name: "terms of use" })).toBeAttached();
  });
});
