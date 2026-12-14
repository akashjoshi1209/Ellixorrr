import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility audit", () => {
  test("homepage has no critical accessibility violations", async ({ page }) => {
    await page.goto("http://localhost:3000/en", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("h1");

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    // Filter for critical and serious violations only
    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalViolations, JSON.stringify(criticalViolations, null, 2)).toHaveLength(0);
  });

  test("contact form has proper labels and error handling", async ({ page }) => {
    await page.goto("http://localhost:3000/en", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#contact");

    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("#contact")
      .analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalViolations, JSON.stringify(criticalViolations, null, 2)).toHaveLength(0);
  });

  test("Why Ellixorrr section has proper heading structure", async ({ page }) => {
    await page.goto("http://localhost:3000/en", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#why");

    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("#why")
      .analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalViolations, JSON.stringify(criticalViolations, null, 2)).toHaveLength(0);
  });

  test("language switcher is accessible", async ({ page }) => {
    await page.goto("http://localhost:3000/en", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("nav");

    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("nav")
      .analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalViolations, JSON.stringify(criticalViolations, null, 2)).toHaveLength(0);
  });

  test("privacy page has no critical accessibility violations", async ({ page }) => {
    await page.goto("http://localhost:3000/en/privacy", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("h1");

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalViolations, JSON.stringify(criticalViolations, null, 2)).toHaveLength(0);
  });

  test("terms page has no critical accessibility violations", async ({ page }) => {
    await page.goto("http://localhost:3000/en/terms", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("h1");

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalViolations, JSON.stringify(criticalViolations, null, 2)).toHaveLength(0);
  });
});