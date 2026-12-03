import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Every primary page, both themes, contrast included: the site shell bridges the
// legacy --jr-* tokens to the design system, so a regression shows up here first.
const routes = ["/v2", "/v2/projetos", "/v2/sobre", "/v2/contato", "/v2/engineering", "/v2/projetos/ecovoz"];

test.describe("Site pages", () => {
  // Version A is light only (taste-skill: dark pages are for tech sites); dark system preference must still pass.
  for (const scheme of ["light", "dark"] as const) {
    for (const route of routes) {
      test(`${route} has no axe violations in ${scheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(route, { waitUntil: "networkidle" });
        // Let the hero's one entrance finish: axe would otherwise measure contrast mid-fade.
        await page.waitForFunction(() => !document.documentElement.classList.contains("m-enter") || document.documentElement.classList.contains("m-enter-done"));
        await page.waitForTimeout(900);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  }

  test("projects page groups products and agents", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });
    await expect(page.locator("#projetos article")).toHaveCount(4);
    await expect(page.locator("#agentes article")).toHaveCount(3);
    await expect(page.locator("#agentes article").first()).toContainText("Agente DEV");
  });

  test("about page carries the process, the journey and the live products", async ({ page }) => {
    await page.goto("/v2/sobre", { waitUntil: "networkidle" });
    await expect(page.locator("#processo ol > li")).toHaveCount(5);
    await expect(page.locator("#trajetoria")).toBeVisible();
    await expect(page.getByRole("link", { name: /Control Finance/ })).toBeVisible();
  });

  test("contact form submits", async ({ page }) => {
    await page.goto("/v2/contato", { waitUntil: "networkidle" });
    await page.getByLabel("Nome").fill("Maria");
    await page.getByLabel("E-mail", { exact: true }).fill("maria@example.com");
    await page.getByLabel("Mensagem").fill("Quero conversar sobre um projeto.");
    await page.getByRole("button", { name: "Enviar mensagem" }).click();
    await expect(page.getByRole("status")).toContainText("Mensagem enviada");
  });

  test("locale switch keeps the current page", async ({ page }) => {
    await page.goto("/v2/sobre", { waitUntil: "networkidle" });
    await page.getByRole("banner").getByRole("button", { name: "EN-GB" }).click();
    await page.waitForURL("**/en-gb/v2/sobre");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
