import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

test.describe("codex navigation", () => {
  test("the atlas home links to the renal chapter", async ({ page }) => {
    await page.goto("/atlas");
    await page.getByRole("link", { name: /The kidney/ }).click();
    await expect(page).toHaveURL(/\/renal$/);
    await expect(page.getByRole("heading", { level: 1, name: "Why does creatinine rise?" })).toBeVisible();
  });

  test("on a wide screen the spine lists chapters and sections, and follows the reader", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/renal");
    const spine = page.getByRole("banner");
    await expect(spine.getByRole("button", { name: "Contents" })).toBeHidden();
    const chapters = spine.getByRole("navigation", { name: "Chapters" });
    await expect(chapters.getByRole("link", { name: /The kidney/ })).toHaveAttribute("aria-current", "page");
    await expect(chapters.getByRole("link", { name: /Heart failure/ })).toBeVisible();

    await chapters.getByRole("link", { name: "Test your reasoning" }).click();
    await expect(page).toHaveURL(/#practice$/);
    await expect(chapters.getByRole("link", { name: "Test your reasoning" })).toHaveAttribute("aria-current", "location");
    // The spine stays in view while the page scrolls.
    const box = await spine.boundingBox();
    expect(box!.y).toBe(0);
  });

  test("the spine shows the reader's place and returns to it", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/renal");
    await page.locator(".step-nav").getByRole("button", { name: "Follow the mechanism" }).click();
    await page.getByRole("button", { name: "Obstruction downstream" }).click();
    const status = page.locator(".lesson-status");
    await expect(status).toContainText("step 2 of 5");
    await expect(status).toContainText("obstruction");
    await page.locator("#sources").scrollIntoViewIfNeeded();
    await status.getByRole("button", { name: "Return to this step" }).click();
    await expect(page.locator("#lesson")).toHaveAttribute("data-step", "disturbance");
    await expect(page.locator("#step-heading")).toBeFocused();
  });

  test("on a phone the contents open in place and close after choosing", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/renal");
    const toggle = page.getByRole("button", { name: "Contents" });
    await expect(page.getByRole("navigation", { name: "Chapters" })).toBeHidden();
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close contents" })).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("navigation", { name: "Chapters" }).getByRole("link", { name: "Sources" }).click();
    await expect(page).toHaveURL(/#sources$/);
    await expect(page.getByRole("navigation", { name: "Chapters" })).toBeHidden();
  });

  test("the heart failure sample sits in the same codex", async ({ page }) => {
    await page.goto("/heart-failure");
    await expect(page.getByRole("navigation", { name: "Atlas" }).getByRole("link", { name: "Sources" })).toBeVisible();
    await expect(page.getByText(/Early sample from the first prototype/)).toBeVisible();
  });

  test("the contents menu passes automated accessibility checks when open", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/renal");
    await page.getByRole("button", { name: "Contents" }).click();
    await expectNoA11yViolations(page);
  });
});
