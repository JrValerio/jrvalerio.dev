import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Every primary page, both themes, contrast included: the site shell bridges the
// legacy --jr-* tokens to the design system, so a regression shows up here first.
const routes = ["/v2", "/v2/projetos", "/v2/sobre", "/v2/contato", "/v2/engineering", "/v2/projetos/ecovoz"];

test.describe("Site pages", () => {
  for (const scheme of ["light", "dark"] as const) {
    for (const route of routes) {
      test(`${route} has no axe violations in ${scheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(route, { waitUntil: "networkidle" });
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  }

  test("projects page filters by kind", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });
    const panel = page.getByRole("tabpanel");
    await expect(panel.locator("article")).toHaveCount(7);

    await page.getByRole("tab", { name: "Agentes" }).click();
    await expect(page.getByRole("tabpanel").locator("article")).toHaveCount(3);
    await expect(page.getByRole("tabpanel").locator("article").first()).toContainText("Agente DEV");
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
    await page.getByRole("button", { name: "EN-GB" }).click();
    await page.waitForURL("**/en-gb/v2/sobre");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
