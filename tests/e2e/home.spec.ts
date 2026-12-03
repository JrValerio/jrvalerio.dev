import { expect, test } from "@playwright/test";

test.describe("Home", () => {
  test("renders the hero with real numbers in the server HTML", async ({ request }) => {
    const html = await (await request.get("/v2")).text();
    expect(html).toContain("Amaro");
    expect(html).toContain("amaro-portrait");
    expect(html).toMatch(/27 PRs entregues/);
    expect(html).toMatch(/produtos em produção/);
  });

  test("shows only the three featured projects and links to the full list", async ({ page }) => {
    await page.goto("/v2", { waitUntil: "networkidle" });
    await expect(page.locator("main article")).toHaveCount(3);
    await page.getByRole("link", { name: /ver os sete projetos/i }).click();
    await page.waitForURL("**/v2/projetos");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("on a phone, the name and the main CTA fit in the first screen", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/v2", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(page.getByRole("main").getByRole("link", { name: /ver os projetos/i })).toBeInViewport();
  });

  test("stays short on a phone (no one-page scroll)", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/v2", { waitUntil: "networkidle" });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(height).toBeLessThan(4600);
  });

  test("serves the English home on /en-gb/v2", async ({ page }) => {
    await page.goto("/en-gb/v2", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Full-stack developer");
    await expect(page.getByRole("navigation", { name: "Main", exact: true })).toBeVisible();
    await expect(page.getByText(/PRs shipped/)).toBeVisible();
  });
});
