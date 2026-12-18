import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

test.describe("all-systems explorer", () => {
  test("lists every body system from the content map", async ({ page }) => {
    await page.goto("/systems");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Choose a system");
    await expect(page.locator(".system-tile")).toHaveCount(24);
    await expect(page.locator("main")).not.toContainText("429 conditions");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Systems", exact: true })).toHaveAttribute("aria-current", "page");
  });

  test("search across every system finds conditions and presentations", async ({ page }) => {
    await page.goto("/systems");
    await page.getByLabel("Search every condition and presentation").fill("chest pain");
    await expect(page.locator(".mrow", { hasText: "Chest pain" })).toBeVisible();
    await page.getByLabel("Search every condition and presentation").fill("zzzz");
    await expect(page.getByText(/Nothing matches/)).toBeVisible();
  });

  test("a system lists its conditions first, then presentations, and opens an outline", async ({ page }) => {
    await page.goto("/systems/heart");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Heart and vessels");
    await expect(page.locator("#h-conditions")).toHaveText("Conditions"); // no counts in headings (editor asked 2026-12-16)
    await expect(page.locator("section[aria-labelledby=h-conditions] .mtile")).toHaveCount(30);
    await page.getByRole("button", { name: "Presentations" }).click();
    await expect(page.locator("#h-conditions")).toHaveCount(0);
    await expect(page.locator(".mtile", { hasText: "Palpitations" })).toBeVisible();
    await page.getByRole("button", { name: "Both" }).click();
    await page.locator(".mtile", { hasText: "Heart failure" }).click();
    await expect(page).toHaveURL(/\/topics\/heart-failure$/);
    // Heart failure now has a full study page; topics without one still show an outline.
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Heart failure");
    await expect(page.getByRole("tab", { name: "Mechanism", exact: true })).toBeVisible();
    await page.goto("/topics/chest-pain"); // presentations have study pages too
    await expect(page.getByRole("tab", { name: "Mechanism", exact: true })).toBeVisible();
  });

  test("gastro topics keep their study pages", async ({ page }) => {
    await page.goto("/systems/liver");
    await page.locator(".mtile", { hasText: "Acute pancreatitis" }).click();
    await expect(page).toHaveURL(/\/gastro\/acute-pancreatitis$/);
    await page.goto("/topics/acute-pancreatitis");
    await expect(page).toHaveURL(/\/gastro\/acute-pancreatitis$/);
  });

  for (const path of ["/systems", "/systems/heart", "/systems/gi", "/topics/heart-failure", "/topics/chest-pain"]) {
    test(`no automated accessibility violations on ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForTimeout(800);
      await expectNoA11yViolations(page);
    });
  }
});
