import { expect, test } from "@playwright/test";

test.describe("Navigation", () => {
  test("primary nav routes to each page and marks it as current", async ({ page }) => {
    await page.goto("/v2");

    const routes = [
      { label: /projetos/i, expectedPath: "/v2/projetos" },
      { label: /sobre/i, expectedPath: "/v2/sobre" },
      { label: /engenharia/i, expectedPath: "/v2/engineering" },
    ];

    const nav = page.getByRole("navigation", { name: "Principal", exact: true });
    for (const { label, expectedPath } of routes) {
      await nav.getByRole("link", { name: label }).click();
      await page.waitForURL(`**${expectedPath}`);
      await expect(nav.getByRole("link", { name: label })).toHaveAttribute("aria-current", "page");
    }
  });

  test("logo returns home and the nav button opens contact", async ({ page }) => {
    await page.goto("/v2/sobre");
    await page.getByRole("banner").getByRole("link", { name: "Vamos conversar" }).click();
    await page.waitForURL("**/v2/contato");
    await page.getByRole("banner").getByRole("link", { name: /amaro júnior/i }).click();
    await page.waitForURL(/\/v2$/);
  });

  test("footer reaches the secondary pages", async ({ page }) => {
    await page.goto("/v2");
    const footer = page.getByRole("navigation", { name: "Mais", exact: true });
    for (const [label, path] of [
      [/arquitetura/i, "/v2/architecture"],
      [/métricas/i, "/v2/metrics"],
      [/princípios/i, "/v2/principles"],
      [/arquivo/i, "/v2/archive"],
    ] as const) {
      await footer.getByRole("link", { name: label }).click();
      await page.waitForURL(`**${path}`);
    }
  });

  test("mobile menu opens, lists the pages and closes after navigating", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/v2");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const nav = page.getByRole("navigation", { name: "Principal", exact: true });
    await nav.getByRole("link", { name: /sobre/i }).click();
    await page.waitForURL("**/v2/sobre");
    await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("browser back button restores previous page near the top", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });

    await page.getByRole("navigation", { name: "Principal", exact: true }).getByRole("link", { name: /sobre/i }).click();
    await page.waitForURL("**/sobre");

    await page.goBack();
    await page.waitForURL("**/projetos");
    const scrollTop = await page.evaluate(() => window.scrollY);
    expect(scrollTop).toBeLessThan(200);
  });

  test("hard refresh on a non-home route retains content", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });
    await page.reload({ waitUntil: "networkidle" });

    expect(page.url()).toContain("projetos");
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("404 on unknown route shows not-found page", async ({ page }) => {
    const response = await page.goto("/v2/rota-que-nao-existe");
    expect(response?.status()).toBe(404);
  });
});
