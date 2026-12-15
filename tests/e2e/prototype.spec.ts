import path from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

// The original static prototype pages, opened straight from disk.
const pages = ["index.html", "method.html", "studio.html"];

for (const file of pages) {
  test(`prototype/${file} has no automatically detectable accessibility violations`, async ({ page }) => {
    await page.goto(pathToFileURL(path.join(process.cwd(), "prototype", file)).href);
    await expect(page.locator("body")).toBeVisible();
    await expectNoA11yViolations(page);
  });
}
