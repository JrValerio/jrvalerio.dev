import { expect, test } from "@playwright/test";

const routes = [
  { prefix: "/v2", summary: "Plataforma multimodal de comunicação assistiva", adr: "Estratégia do contêiner de rolagem", archive: "Aplicação minimalista para criar e compartilhar notas", name: "Nome", invalid: "Nome obrigatório", node: "Nó selecionado" },
  { prefix: "/en-gb/v2", summary: "Multimodal assistive communication platform", adr: "Shell scroll container strategy", archive: "Minimal application for creating and sharing notes", name: "Name", invalid: "Name is required", node: "Selected node" },
  { prefix: "/es-intl/v2", summary: "Plataforma multimodal de comunicación asistida", adr: "Estrategia del contenedor de desplazamiento", archive: "Aplicación minimalista para crear y compartir notas", name: "Nombre", invalid: "El nombre es obligatorio", node: "Nodo seleccionado" },
];

for (const { prefix, summary, adr, archive, name, invalid, node } of routes) {
  test(`localised body content and forms: ${prefix}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${prefix}/projetos/ecovoz`);
    await expect(page.getByText(summary, { exact: false }).first()).toBeVisible();
    await expect(page.locator("meta[name=description]")).toHaveAttribute("content", new RegExp(summary));
    await page.goto(`${prefix}/engineering/ADR-001-shell-scroll-container`);
    await expect(page.getByRole("heading", { name: adr })).toBeVisible();
    await page.goto(`${prefix}/archive`);
    await expect(page.getByText(archive, { exact: false }).first()).toBeVisible();
    await page.goto(`${prefix}/architecture`);
    await expect(page.getByText(node, { exact: true })).toBeVisible();
    await page.goto(`${prefix}/contato`);
    await expect(page.getByRole("textbox", { name, exact: true })).toBeVisible();
    await page.locator("button[type=submit]").click();
    await expect(page.getByText(invalid, { exact: true })).toBeVisible();
  });
}
