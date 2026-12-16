import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

const url = "/gastro/acute-pancreatitis/stages";
const layer = (page: import("@playwright/test").Page, name: string) => page.locator(`.plate-fig [data-layer="${name}"]`);

test.describe("stage plates", () => {
  test("steps through every stage, keeps the anatomy fixed and returns to healthy", async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("stage by stage");
    await expect(layer(page, "stone")).not.toHaveClass(/\bon\b/);

    await page.getByRole("button", { name: "Start the disease" }).click();
    await expect(page.locator(".plate-controls .count")).toHaveText("Stage 1 of 13");
    await expect(layer(page, "stone")).toHaveClass(/\bon\b/);
    await expect(layer(page, "pressure")).toHaveClass(/\bfresh\b/);

    for (let i = 2; i <= 13; i++) await page.getByRole("button", { name: "Next stage" }).click();
    await expect(page.locator(".plate-controls .count")).toHaveText("Stage 13 of 13");
    await expect(layer(page, "necrosis")).toHaveClass(/\bon\b/);
    await expect(page.getByRole("button", { name: "Next stage" })).toBeDisabled();

    // Healthy clears every disease overlay at once.
    await page.getByRole("button", { name: "Healthy", exact: true }).click();
    for (const l of ["stone", "inflamed", "necrosis", "leak", "organs", "ca-low"]) await expect(layer(page, l)).not.toHaveClass(/\bon\b/);
    await expect(layer(page, "ca-normal")).toHaveClass(/\bon\b/);
  });

  test("changing level keeps the stage", async ({ page }) => {
    await page.goto(url);
    await page.getByRole("button", { name: "Start the disease" }).click();
    await page.getByRole("button", { name: "Next stage" }).click();
    await page.getByRole("button", { name: "Advanced" }).click();
    await expect(page.locator(".plate-controls .count")).toHaveText("Stage 2 of 13");
    await expect(page.locator(".plate-text .explain")).toContainText("mitochondrial failure");
  });

  test("all-stages view shows numbered frames and opens one large", async ({ page }) => {
    await page.goto(url);
    await page.getByRole("button", { name: "All stages" }).click();
    await expect(page.locator(".storyboard figure")).toHaveCount(14);
    await expect(page.locator(".storyboard figcaption").nth(5)).toContainText("GI-PAN-P.5");
    await page.getByRole("button", { name: "Open this stage large" }).nth(4).click();
    await expect(page.locator(".plate-controls .count")).toHaveText("Stage 4 of 13");
  });

  test("the patient changes with the stage, and motion can be paused", async ({ page }) => {
    await page.goto(url);
    const patient = page.locator(".patient-card .patient");
    await expect(patient).toHaveClass(/face-calm/);
    await page.getByRole("button", { name: "Start the disease" }).click();
    for (let i = 2; i <= 6; i++) await page.getByRole("button", { name: "Next stage" }).click();
    await expect(patient).toHaveClass(/pose-forward/);
    await expect(page.locator(".patient-tags")).toContainText("Pain through to the back");
    const toggle = page.getByRole("button", { name: /(Pause|Play) motion/ });
    const wasPaused = /is-paused/.test((await patient.getAttribute("class")) ?? "");
    await toggle.click();
    if (wasPaused) await expect(patient).not.toHaveClass(/is-paused/);
    else await expect(patient).toHaveClass(/is-paused/);
    await page.getByRole("button", { name: "Healthy", exact: true }).click();
    await expect(patient).toHaveClass(/face-calm/);
  });

  test("3D organ view loads and follows the stage", async ({ page }) => {
    await page.goto(url);
    await page.getByRole("button", { name: "Start the disease" }).click();
    await page.getByRole("button", { name: "3D organs" }).click();
    await expect(page.locator("figure.o3 canvas")).toBeVisible({ timeout: 15000 });
    await expect(page.locator("figure.o3 figcaption")).toContainText("stone");
    await page.getByRole("button", { name: "Stage drawing" }).click();
    await expect(page.locator(".plate-fig svg.plate-svg")).toBeVisible();
  });

  test("has no automatic accessibility violations", async ({ page }) => {
    await page.goto(url);
    await page.getByRole("button", { name: "Start the disease" }).click();
    await expectNoA11yViolations(page);
  });
});
