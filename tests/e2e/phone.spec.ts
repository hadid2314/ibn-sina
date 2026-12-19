import { expect, test } from "@playwright/test";

// Phone pass (2026-12-19): on touch screens the breadcrumb links and the level switch
// need a tap area at least 44 CSS pixels tall. Runs in the "mobile" project (Pixel 7, touch).
test.describe("touch targets on phones", () => {
  test.skip(({ hasTouch }) => !hasTouch, "touch screens only");

  for (const route of ["/systems/kidney", "/topics/heart-failure", "/gastro/acute-pancreatitis/stages"]) {
    test(`breadcrumb and level buttons are easy to tap on ${route}`, async ({ page }) => {
      await page.goto(route);
      const targets = page.locator(".crumbs a, .level-switch button");
      await expect(targets.first()).toBeVisible();
      const heights = await targets.evaluateAll((els) =>
        els.filter((el) => el.getBoundingClientRect().width > 0).map((el) => [el.textContent?.trim(), el.getBoundingClientRect().height] as const),
      );
      expect(heights.length).toBeGreaterThan(0);
      for (const [label, height] of heights) expect(height, `${label} tap height`).toBeGreaterThanOrEqual(44);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(extra).toBeLessThanOrEqual(0);
    });
  }
});
