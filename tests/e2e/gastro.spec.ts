import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

test.describe("gastroenterology explorer", () => {
  test("old pages send readers to their replacements", async ({ page }) => {
    for (const [from, to] of [["/gastro", /\/systems\/gi$/], ["/atlas", /\/systems$/], ["/renal", /\/systems\/kidney$/], ["/curiosity", /\/patient-log$/]] as const) {
      await page.goto(from);
      await expect(page).toHaveURL(to);
    }
    await expect(page.getByRole("link", { name: "Kidney lesson" })).toHaveCount(0);
  });

  test("Curiosity is the last tab on a study page", async ({ page }) => {
    await page.goto("/gastro/jaundice");
    await expect(page.getByRole("tab").last()).toHaveText("Curiosity");
  });

  test("a gastro presentation has a full study page", async ({ page }) => {
    await page.goto("/gastro/diarrhoea"); // every gastro condition and presentation now has a full page
    await expect(page.getByRole("tab", { name: "Mechanism" })).toBeVisible();
  });

  test("changing level keeps the section and the mechanism step", async ({ page }) => {
    // Start the 3D patient still (reduced motion) so software-rendered CI browsers stay responsive; motion has its own test in plates.spec.ts.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/gastro/acute-pancreatitis");
    await page.getByRole("tab", { name: "Mechanism" }).click();
    await expect(page).toHaveURL(/#mechanism$/);
    await page.getByRole("button", { name: "Next step" }).click(); // step 2 has a prediction prompt
    await expect(page.locator(".predict")).toBeVisible();
    await page.locator(".predict").getByRole("button", { name: "Reveal the next step" }).click();
    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.locator(".mech-controls .count")).toHaveText("Step 3 of 13");

    // The level bar slides away while reading down; moving focus to it brings it back.
    await expect(async () => {
      await page.getByRole("button", { name: "Beginner" }).focus();
      await expect(page.locator(".level-bar")).toBeInViewport({ ratio: 0.5, timeout: 1000 });
    }).toPass();
    await page.getByRole("button", { name: "Beginner" }).click();
    await expect(page.getByRole("button", { name: "Beginner" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("tab", { name: "Mechanism" })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(".mech-controls .count")).toHaveText("Step 3 of 13");
    await expect(page.locator(".explain").first()).toContainText("One switched-on enzyme switches on the others");

    // The level is remembered on this device.
    await page.reload();
    await expect(page.getByRole("button", { name: "Beginner" })).toHaveAttribute("aria-pressed", "true");
  });

  test("Why? opens in place, can open the map, and Back returns to the finding", async ({ page }) => {
    await page.goto("/gastro/acute-pancreatitis#presentation");
    await page.getByRole("button", { name: "Why? Low calcium" }).click();
    // The answer opens under the finding, without leaving the section.
    await expect(page.getByRole("tab", { name: "Presentation" })).toHaveAttribute("aria-selected", "true");
    const why = page.locator(".why-inline");
    await expect(why).toContainText("Low serum calcium");
    await expect(why).toContainText("lipase splits fat");
    await why.getByRole("button", { name: "See this step on the full map" }).click();
    await expect(page.getByRole("tab", { name: "Mechanism" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("button", { name: /Test finding: Low serum calcium/ })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: /Back to Presentation/ }).click();
    await expect(page.getByRole("tab", { name: "Presentation" })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#f-low-calcium")).toBeFocused();
  });

  test("the three levels present the mechanism differently", async ({ page }) => {
    await page.goto("/gastro/acute-pancreatitis#mechanism");
    await page.getByRole("button", { name: "Advanced" }).click();
    await expect(page.getByRole("heading", { name: "Every link in the map" })).toBeVisible();
    await expect(page.locator(".mech-controls .count")).toHaveText("Step 13 of 13");
    await page.getByRole("button", { name: "Beginner" }).click();
    await expect(page.getByRole("heading", { name: "Every link in the map" })).toHaveCount(0);
    await expect(page.locator(".chain")).toBeVisible();
    await expect(page.locator(".claim-chip, a[aria-label^='Source for this statement']")).toHaveCount(0);
  });

  test("levels change the wording in the mind map and presentation", async ({ page }) => {
    await page.goto("/gastro/acute-pancreatitis#mind-map");
    await page.getByRole("button", { name: "Student" }).click();
    await expect(page.locator("main")).toContainText("Ultrasound for gallstones");
    await page.getByRole("button", { name: "Beginner" }).click();
    await expect(page.locator("main")).toContainText("Scan for gallstones");
    await expect(page.locator("main")).not.toContainText("Ultrasound for gallstones");
    // The vignette reads as a presentation, with no "Fictional case" label.
    await page.goto("/gastro/acute-pancreatitis");
    await expect(page.locator("main")).not.toContainText("Fictional case");
    await expect(page.locator("footer")).toContainText("invented for teaching");
  });

  test("the Curiosity tab saves a note and compares it with our explanation", async ({ page }) => {
    await page.goto("/gastro/jaundice#curiosity");
    await expect(page.getByRole("tab", { name: "Curiosity" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("list", { name: "How settled each answer is" })).toBeVisible();
    await page.locator("#note-0").fill("conjugated bilirubin is water soluble");
    await page.getByRole("button", { name: "Compare with our explanation" }).first().click();
    await expect(page.locator(".enquiry-answer").first()).toBeVisible();
    await page.reload();
    await expect(page.locator("#note-0")).toHaveValue("conjugated bilirubin is water soluble");
  });

  test("a presentation finding links to its own page, which lists the conditions that cause it", async ({ page }) => {
    await page.goto("/gastro/acute-pancreatitis#presentation");
    await page.getByRole("link", { name: "Presentation page: Nausea" }).click();
    await expect(page).toHaveURL(/\/gastro\/nausea$/);
    await expect(page.getByRole("heading", { name: "Conditions that can cause this" })).toBeVisible();
    await expect(page.locator(".cause-list")).toContainText("Acute pancreatitis");
  });

  test("the enquiry keeps my questions and an anonymous diary, and blocks identifiers", async ({ page }) => {
    await page.goto("/gastro/acute-pancreatitis#curiosity");
    await page.getByRole("button", { name: "2 Your questions" }).click();
    await expect(page.locator(".ai-card")).toContainText("not switched on");
    await page.locator("#my-q").fill("Why do some people with gallstones never get pancreatitis?");
    await page.getByRole("button", { name: "Add to my questions" }).click();
    await page.locator(".prompt-list").getByRole("button", { name: /^Add:/ }).first().click();
    await expect(page.locator(".my-questions li")).toHaveCount(2);

    await page.getByRole("button", { name: "3 How to find out" }).click();
    await page.locator("#m-0").selectOption("Watch patients and keep a diary");

    await page.getByRole("button", { name: "4 Patient log" }).click();
    await page.locator("#log-noticed").fill("Mrs Smith in bed 4 had pain easing when leaning forward");
    await expect(page.locator(".warn")).toContainText("could identify someone");
    await expect(page.getByRole("button", { name: "Save to my log" })).toBeDisabled();
    await page.locator("#log-noticed").fill("A woman in her 50s whose pain eased when leaning forward");
    await page.getByText("Add more tags").click();
    await page.locator("#log-tags").fill("leaning forward eases, gallstones");
    await page.getByRole("button", { name: "Save to my log" }).click();
    await expect(page.locator(".diary-list > li")).toHaveCount(1);

    await page.getByRole("button", { name: "5 Patterns and next step" }).click();
    await expect(page.locator(".bars")).toContainText("leaning forward eases");
    await page.reload();
    await page.getByRole("button", { name: "2 Your questions" }).click();
    await expect(page.locator(".my-questions li")).toHaveCount(2);
  });

  test("the Patient log reads obs, bloods and tags from a note, and deleting needs a confirm", async ({ page }) => {
    await page.goto("/patient-log");
    await expect(page.getByRole("heading", { level: 1, name: "Patient log" })).toBeVisible();
    await expect(page.locator("main")).not.toContainText("Ibn Sina");

    await page.locator("#log-noticed").fill("woman with sob cp, sats 91%, HR 118, trop 340");
    const bd = page.getByRole("region", { name: "Your note, broken down" });
    await expect(bd).toContainText("Oxygen saturation");
    await expect(bd).toContainText("118");
    await expect(bd).toContainText("Troponin");
    await expect(bd.locator(".lt")).toHaveText(["Breathlessness", "Chest pain"]);
    await expect(bd).not.toContainText("Anal fissure");

    // Everyday phrasing and a typo still give tags and the patient details.
    await page.locator("#log-noticed").fill("26 yr old male , adominal bloating , past 3 days , intermittent diffuse pain ,");
    await expect(bd.locator(".lt")).toHaveText(["Abdominal distension", "Abdominal pain"]);
    await expect(bd).toContainText("26 years");
    await expect(bd).toContainText("3 days");
    await expect(bd).toContainText("intermittent");

    await page.locator("#log-noticed").fill("woman with sob cp, sats 91%, HR 118, trop 340");
    await expect(bd.locator(".lt")).toHaveText(["Breathlessness", "Chest pain"]);
    await page.getByRole("button", { name: "Save to my log" }).click();

    for (const note of ["A man in his 60s with jaundice and weight loss, ?pancreatic cancer", "A woman in her 70s, painless jaundice, pancreatic cancer on CT"]) {
      await page.locator("#log-noticed").fill(note);
      await page.getByRole("button", { name: "Save to my log" }).click();
    }
    await expect(page.locator(".diary-list > li")).toHaveCount(3);
    await expect(page.locator(".diary-list > li").first().getByRole("button", { name: /Delete entry/ })).toBeHidden();

    // Deleting sits behind a menu and a confirm.
    const first = page.locator(".diary-list > li").last();
    await first.getByLabel("Entry options").click();
    await first.getByRole("button", { name: "Delete entry…" }).click();
    await first.getByRole("button", { name: "Keep it" }).click();
    await expect(page.locator(".diary-list > li")).toHaveCount(3);
    await first.getByRole("button", { name: "Delete entry…" }).click();
    await first.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(page.locator(".diary-list > li")).toHaveCount(2);

    await page.getByRole("button", { name: "2 Patterns" }).click();
    await expect(page.locator(".pairs")).toContainText("Pancreatic cancer");
    await expect(page.locator(".pairs")).toContainText("2 times");
  });

  test("a source marker opens its claim", async ({ page }) => {
    await page.goto("/gastro/gi-bleeding#management");
    await page.getByRole("link", { name: "Source for this statement: claim GI-BLD-006" }).first().click();
    await expect(page.locator("#claim-GI-BLD-006")).toBeFocused();
    await expect(page.locator("#claim-GI-BLD-006")).toContainText("Recommendations 1.4.3 and 1.4.4");
  });

  test("five questions: one tap each, marked automatically, with confidence and a saved record", async ({ page }) => {
    await page.goto("/gastro/coeliac-disease#practice");
    const sure = (name: string) => page.locator(".sure-row").getByRole("button", { name, exact: true });
    // Confidence stays locked until an answer is picked.
    await expect(sure("Sure")).toBeDisabled();
    // Q1: pick the missing link, right but a guess.
    await expect(page.locator(".gap-chain li.gap")).toHaveCount(1);
    await page.getByRole("button", { name: /Villous atrophy is worst in the proximal small bowel/ }).click();
    await sure("Guessing").click();
    await expect(page.locator(".verdict")).toContainText("Correct");
    await expect(page.getByText("Right, but a guess.")).toBeVisible();
    await page.getByRole("button", { name: "Next question" }).click();
    // Q2: a confident wrong answer.
    await page.getByRole("button", { name: /Ulcerative colitis, proctosigmoiditis/ }).click();
    await sure("Sure").click();
    await expect(page.locator(".verdict")).toContainText("Not quite");
    await expect(page.getByText("Sure but wrong.")).toBeVisible();
    await page.getByRole("button", { name: "Next question" }).click();
    // Q3 to Q5: wrong, wrong, right.
    for (const [choice, right] of [
      ["HLA-DQ2 and DQ8 typing", false],
      ["Test now on her current diet", false],
      ["An IgG-based test", true],
    ] as const) {
      await page.locator(".options").getByRole("button", { name: new RegExp(choice) }).click();
      await sure("Unsure").click();
      await expect(page.locator(".verdict")).toContainText(right ? "Correct" : "Not quite");
      await page.getByRole("button", { name: /Next question|See my score/ }).click();
    }
    await expect(page.locator(".result-card")).toBeVisible();
    await expect(page.locator(".result-card .score-ring")).toContainText("40%");
    await expect(page.locator(".result-count")).toContainText("2 of 5 right");
    await expect(page.locator(".result-card .rag")).toHaveText("Red");
    await expect(page.locator(".answer-strip li")).toHaveCount(5);
    await expect(page.getByText("Saved in this browser")).toBeVisible();
    await expect(page.getByRole("link", { name: /Next up:/ })).toBeVisible();

    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("ibnsina.progress.v1") ?? "{}"));
    expect(stored.topics["coeliac-disease"].rag).toBe("red");
    expect(stored.topics["coeliac-disease"].attempts[0].answers.map((a: { score: number }) => a.score)).toEqual([1, 0, 0, 0, 1]);
    expect(stored.topics["coeliac-disease"].attempts[0].answers[1].confidence).toBe("C");

    // A complete retry starts from Q1 with nothing picked.
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.locator(".option[aria-pressed=true]")).toHaveCount(0);
    await expect(sure("Sure")).toBeDisabled();

    await page.goto("/progress");
    await expect(page.locator(".prog-hero")).toContainText("40%");
    await expect(page.locator(".prog-hero")).toContainText("2");
    await expect(page.locator(".prog-list")).toContainText("Coeliac disease");
    await expect(page.locator(".prog-conf")).toContainText("Sure");
  });

  test("keyboard: a letter picks, S U or G locks in, N moves on", async ({ page }) => {
    await page.goto("/gastro/coeliac-disease#practice");
    await page.locator("#practice-root").waitFor();
    await page.keyboard.press("b");
    await expect(page.locator(".option[aria-pressed=true]")).toHaveCount(1);
    await page.keyboard.press("u");
    await expect(page.locator(".verdict")).toBeVisible();
    await page.keyboard.press("n");
    await expect(page.locator(".q-type")).toContainText("Q2.");
  });

  for (const path of ["/", "/systems/gi", "/gastro/jaundice", "/gastro/jaundice#mechanism", "/gastro/jaundice#practice", "/gastro/jaundice#curiosity", "/gastro/jaundice#mind-map", "/gastro/nausea", "/patient-log", "/progress"]) {
    test(`no automated accessibility violations on ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForTimeout(1200);
      await expectNoA11yViolations(page);
    });
  }
});
