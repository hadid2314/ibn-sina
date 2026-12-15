import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

test.describe("heart failure chapter", () => {
  test("loads with every figure and no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    await page.goto("/heart-failure");
    await expect(page.getByRole("heading", { level: 1, name: "Heart failure" })).toBeVisible();
    await expect(page.locator("canvas")).toBeVisible();
    await expect(page.getByRole("img", { name: /Frank–Starling/ })).toBeVisible();
    await expect(page.locator(".react-flow__node")).toHaveCount(9);
    await expect(page.locator(".katex").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "References" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("the time slider moves every figure to the same stage", async ({ page }) => {
    await page.goto("/heart-failure");
    const slider = page.getByRole("slider", { name: "Time" });
    const ef = page.locator(".vitals div", { hasText: "Ejection fraction" }).locator("dd");

    await expect(page.locator("[aria-live=polite]").getByText("Healthy heart", { exact: true })).toBeVisible();
    const healthyEf = Number((await ef.textContent())!.replace(/\D/g, ""));
    await expect(page.locator(".pathway-node.is-active")).toHaveCount(0);

    await slider.fill("0.95");
    await expect(page.locator("[aria-live=polite]").getByText("Decompensation", { exact: true })).toBeVisible();
    await expect(page.locator(".pathway-node.is-active")).toHaveCount(9);
    const failingEf = Number((await ef.textContent())!.replace(/\D/g, ""));
    expect(failingEf).toBeLessThan(healthyEf);
  });

  test("the slider works from the keyboard", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard test runs on desktop");
    await page.goto("/heart-failure");
    await page.getByRole("slider", { name: "Time" }).focus();
    for (let i = 0; i < 25; i++) await page.keyboard.press("ArrowRight");
    await expect(page.locator("[aria-live=polite]").getByText("Myocardial injury", { exact: true })).toBeVisible();
  });

  test("has no automatically detectable accessibility violations", async ({ page }) => {
    await page.goto("/heart-failure");
    await expect(page.locator(".react-flow__node").first()).toBeVisible();
    await expectNoA11yViolations(page);
  });

  test("respects reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/heart-failure");
    await page.getByRole("slider", { name: "Time" }).fill("0.5");
    await expect(page.locator("[aria-live=polite]").getByText("Compensation", { exact: true })).toBeVisible();
    await context.close();
  });
});
