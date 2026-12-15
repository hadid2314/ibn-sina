import { expect, test, type Page } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";
import { simulate, steadyState, at, BASELINE_CLEARANCE_ML_MIN } from "../../src/lib/massBalance";

const plate = (page: Page) => page.locator("#lesson .plate-svg");
const stage = (page: Page) => page.locator("#lesson");

async function open(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/renal");
  await expect(stage(page)).toHaveAttribute("data-step", "healthy");
  return errors;
}

async function toObstruction(page: Page) {
  await page.locator(".step-nav").getByRole("button", { name: "Follow the mechanism" }).click();
  await page.getByRole("button", { name: "Obstruction downstream" }).click();
  await page.getByRole("button", { name: "Show the change" }).click();
  await expect(plate(page)).toHaveAttribute("data-state", "obstruction");
}

test.describe("renal chapter", () => {
  test("opens on the question beside a working plate, with no console errors", async ({ page }) => {
    const errors = await open(page);
    await expect(page.getByRole("heading", { level: 1, name: "Why does creatinine rise?" })).toBeVisible();
    await expect(page.getByRole("img", { name: /Plate I: Glomerular filtration/ })).toBeVisible();
    await expect(page.getByText(/fictional adult/).first()).toBeVisible();
    for (const name of ["Atlas", "Practice", "Discovery", "Sources"]) await expect(page.getByRole("navigation", { name: "Atlas" }).getByRole("link", { name })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("the learner predicts before the change is shown", async ({ page }) => {
    await open(page);
    await page.locator(".step-nav").getByRole("button", { name: "Follow the mechanism" }).click();
    await page.getByRole("button", { name: "Severe fluid loss" }).click();
    await expect(plate(page)).toHaveAttribute("data-state", "healthy");
    await expect(plate(page).locator('[data-layer="highlight"]')).toHaveCount(1);
    await expect(page.locator(".step-nav").getByRole("button", { name: "See the consequence" })).toBeDisabled();
    await page.getByRole("button", { name: "Show the change" }).click();
    await expect(plate(page)).toHaveAttribute("data-state", "loss");
    await expect(plate(page).locator('[data-layer="highlight"]')).toHaveCount(0);
  });

  test("changing level halfway through obstruction keeps the step, branch and paused animation", async ({ page }) => {
    await open(page);
    await toObstruction(page);
    await page.locator(".step-nav").getByRole("button", { name: "See the consequence" }).click();
    await expect(stage(page)).toHaveAttribute("data-step", "filtration");
    await page.getByRole("button", { name: "Pause" }).click();
    await expect(plate(page)).toHaveAttribute("data-playing", "false");
    await page.getByRole("button", { name: "Why?" }).click();

    await page.getByRole("radio", { name: "Professional" }).check();
    await expect(stage(page)).toHaveAttribute("data-level", "professional");
    await expect(stage(page)).toHaveAttribute("data-step", "filtration");
    await expect(stage(page)).toHaveAttribute("data-path", "obstruction");
    await expect(plate(page)).toHaveAttribute("data-state", "obstruction");
    await expect(plate(page)).toHaveAttribute("data-playing", "false");
    await expect(page.getByRole("region", { name: "The missing step" })).toBeVisible();
    await expect(page.locator(".step-text .katex").first()).toBeVisible();
  });

  test("pause freezes every marker", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Pause" }).click();
    const read = () => plate(page).locator("circle").evaluateAll((cs) => cs.map((c) => c.getAttribute("transform")).join("|"));
    const before = await read();
    await page.waitForTimeout(400);
    expect(await read()).toBe(before);
  });

  test("returning to healthy then choosing fluid loss leaves no obstruction marker or stale particles", async ({ page }) => {
    await open(page);
    const counts: number[] = [];
    for (let i = 0; i < 3; i++) {
      await toObstruction(page);
      await expect(plate(page).locator('[data-layer="back-pressure"]')).toHaveCount(1);
      await page.getByRole("button", { name: "Reset to healthy" }).click();
      await expect(plate(page)).toHaveAttribute("data-state", "healthy");
      await expect(plate(page).locator('[data-layer="back-pressure"], [data-layer="distant-blockage"]')).toHaveCount(0);
      counts.push(await plate(page).locator("circle").count());

      await page.locator(".step-nav").getByRole("button", { name: "Follow the mechanism" }).click();
      await page.getByRole("button", { name: "Severe fluid loss" }).click();
      await page.getByRole("button", { name: "Show the change" }).click();
      await expect(plate(page)).toHaveAttribute("data-state", "loss");
      await expect(plate(page).locator('[data-layer="back-pressure"], [data-layer="distant-blockage"]')).toHaveCount(0);
      await page.getByRole("button", { name: "Reset to healthy" }).click();
    }
    expect(new Set(counts).size).toBe(1);
  });

  test("the comparison view keeps the organ aligned and names the changed force", async ({ page }) => {
    await open(page);
    await toObstruction(page);
    await page.locator(".step-nav").getByRole("button", { name: "Step 5: Two routes, one result" }).click();
    // Position on the page (not the viewport), so scroll anchoring does not count as movement.
    const where = () => plate(page).evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
    });
    const box = await where();
    for (const [view, force] of [
      ["Reduced perfusion", /capillary pressure, the outward push, is lower/],
      ["Obstruction", /Bowman’s space pressure, the push back, is higher/],
      ["Healthy", /exceeds the pressures opposing it/],
    ] as const) {
      await page.locator(".compare").getByRole("radio", { name: view }).check();
      await expect(page.locator(".plate-key")).toHaveText(force);
      expect(await where()).toEqual(box);
    }
  });

  test("a Why? step offers a detour and a way back to the same place", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Why?" }).click();
    await page.getByRole("button", { name: /Help first: What is oncotic pressure/ }).click();
    await expect(page.getByText(/draws water towards the side they are on/)).toBeVisible();
    await page.getByRole("button", { name: /Back to “The healthy filter”/ }).click();
    await expect(page.getByText("Link type: Causes")).toBeVisible();
  });

  test("an evidence marker opens its source, and the source index lists every dependent claim", async ({ page }) => {
    await open(page);
    await page.locator(".step-text .cite").first().click();
    const note = page.getByRole("note", { name: /Evidence for REN-GFR-001/ });
    await expect(note).toContainText("Physiology, Glomerular Filtration Rate");
    await expect(note).toContainText("Clinical review: pending");
    const ng148 = page.locator("#src-S-NG148");
    await expect(ng148).toContainText("REN-AKI-001");
    await expect(ng148).toContainText("REN-AKI-002");
    await expect(page.locator("#src-S-HYD")).toContainText("Could not be read");
  });

  test("practice: a wrong answer names the failed link, then retry, then transfer case", async ({ page }) => {
    await open(page);
    const practice = page.locator("#practice");
    await practice.getByRole("button", { name: "Glomerular capillary pressure falls" }).click();
    await expect(practice.locator(".feedback")).toContainText("That is the fluid-loss route");
    await practice.getByRole("button", { name: "Try again" }).click();
    await practice.getByRole("button", { name: "Hydrostatic pressure in Bowman’s space rises" }).click();
    await expect(practice.locator(".feedback")).toContainText("Correct.");
    await practice.getByRole("button", { name: "Next question" }).click();
    await practice.locator("[data-correct=true]").click();
    await practice.getByRole("button", { name: "Next question" }).click();
    await practice.getByRole("button", { name: "Their kidneys are leaking albumin" }).click();
    await expect(practice.locator(".feedback")).toContainText("confuses a filtration marker with albuminuria");
    await practice.getByRole("button", { name: "Try again" }).click();
    await practice.locator("[data-correct=true]").click();
    await practice.getByRole("button", { name: "Finish" }).click();
    await expect(practice).toContainText("Fictional transfer case");
    await practice.getByRole("button", { name: "Repeat the practice" }).click();
    await expect(practice).toContainText("Question 1 of 3");
  });

  test("the mass-balance model responds to clearance and labels itself illustrative", async ({ page }) => {
    await open(page);
    const row96 = page.locator(".readout tbody tr").last().locator("td").first();
    const before = Number(await row96.textContent());
    await page.getByRole("slider", { name: /clearance after hour 12/ }).fill("60");
    const after = Number(await row96.textContent());
    expect(after).toBeLessThan(before);
    await expect(page.locator("#mass-balance")).toContainText("Not a clinical calculator");
  });

  test("level, place in the lesson and notes survive a reload, and can be cleared", async ({ page }) => {
    await open(page);
    await page.getByRole("radio", { name: "Medical student" }).check();
    await toObstruction(page);
    await page.getByLabel("My first prediction").fill("Fewer teal markers");
    await page.reload();
    await expect(stage(page)).toHaveAttribute("data-level", "student");
    await expect(stage(page)).toHaveAttribute("data-path", "obstruction");
    await expect(page.getByLabel("My first prediction")).toHaveValue("Fewer teal markers");
    await page.getByRole("button", { name: "Clear everything stored on this device" }).click();
    await page.reload();
    await expect(stage(page)).toHaveAttribute("data-level", "beginner");
    await expect(stage(page)).toHaveAttribute("data-step", "healthy");
  });

  test("has no automatically detectable accessibility violations in its main states", async ({ page }) => {
    await open(page);
    await expectNoA11yViolations(page);
    await toObstruction(page);
    await page.getByRole("button", { name: "Why?" }).click();
    await page.locator(".step-text .cite").first().click();
    await expectNoA11yViolations(page);
    await page.locator("#practice").getByRole("button", { name: "Glomerular capillary pressure falls" }).click();
    await expectNoA11yViolations(page);
  });
});

test.describe("renal chapter layout", () => {
  for (const width of [320, 375, 390, 768, 1024, 1440]) {
    test(`fits ${width}px without sideways scrolling`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/renal");
      await toObstruction(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const h1 = await page.getByRole("heading", { level: 1 }).boundingBox();
      expect(h1!.x + h1!.width).toBeLessThanOrEqual(width);
    });
  }
});

test.describe("renal chapter with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("starts as a static labelled plate with optional playback", async ({ page }) => {
    await page.goto("/renal");
    await expect(stage(page)).toHaveAttribute("data-step", "healthy");
    await expect(plate(page)).toHaveAttribute("data-playing", "false");
    await expect(plate(page).locator(".plate-labels text").first()).toBeVisible();
    await page.getByRole("button", { name: "Play" }).click();
    await expect(plate(page)).toHaveAttribute("data-playing", "true");
  });
});

test.describe("mass-balance arithmetic", () => {
  test("starts at steady state, never goes negative and approaches G/K", () => {
    const series = simulate(500, 25);
    expect(series[0].c).toBeCloseTo(steadyState(500, BASELINE_CLEARANCE_ML_MIN), 6);
    expect(series.every((p) => p.amount >= 0)).toBe(true);
    const end = at(series, 96).c;
    expect(end).toBeLessThan(steadyState(500, 25));
    expect(end).toBeGreaterThan(series[0].c * 2);
    // Monotonic rise after the drop: the marker lags, it does not jump.
    const after = series.filter((p) => p.t >= 12);
    expect(after.every((p, i) => i === 0 || p.c >= after[i - 1].c)).toBe(true);
    expect(at(series, 13).c - at(series, 12).c).toBeLessThan(30);
  });
});
