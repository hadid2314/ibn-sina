import { test, expect } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

const out = process.env.SHOTS_DIR;

/** Runs a whole set on a non-gastro study page, checks each state for accessibility, and saves screenshots when SHOTS_DIR is set. */
test("one-tap practice and progress pass accessibility checks in every state", async ({ page }, info) => {
  const tag = info.project.name;
  const shot = async (name: string, full = false) => {
    if (out) await page.screenshot({ path: `${out}/${tag}-${name}.png`, fullPage: full });
  };
  await page.goto("/topics/hydronephrosis#practice");
  await page.locator("#practice-root").scrollIntoViewIfNeeded();
  await expectNoA11yViolations(page);
  await page.locator(".options .option").first().click();
  await page.locator("#practice-root").scrollIntoViewIfNeeded();
  await shot("q1-picked");
  await expectNoA11yViolations(page);
  for (let k = 0; k < 5; k++) {
    if (k > 0) await page.locator(".options .option").nth(k % 4).click();
    await page.locator(".sure-row").getByRole("button", { name: ["Sure", "Unsure", "Guessing"][k % 3], exact: true }).click();
    if (k === 0) {
      await page.locator(".feedback").scrollIntoViewIfNeeded();
      await shot("q1-feedback");
      await expectNoA11yViolations(page);
    }
    await page.getByRole("button", { name: /Next question|See my score/ }).click();
  }
  await expect(page.locator(".result-card")).toBeVisible();
  await page.locator(".result-card").scrollIntoViewIfNeeded();
  await shot("result");
  await expectNoA11yViolations(page);
  await page.goto("/progress");
  await expect(page.locator(".prog-hero")).toBeVisible();
  await shot("progress", true);
  await expectNoA11yViolations(page);
});
