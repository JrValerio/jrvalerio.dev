import { expect, test } from "@playwright/test";
test("responsive catalogue and private projects", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/v2/projetos");
  const grid = page.locator("[data-project-grid]");
  await expect(grid.locator("article")).toHaveCount(12);
  const columns = () => grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
  expect(await columns()).toBe(3);
  await expect(grid.locator("#zion").getByText("Projeto privado", {exact:true})).toBeVisible();
  await expect(grid.locator("#zion a")).toHaveCount(0);
  await expect(grid.locator('a[href*="/EcoVoz"], a[href*="/Control-Finance"]')).toHaveCount(0);
  await page.setViewportSize({ width: 800, height: 900 });
  expect(await columns()).toBe(2);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await columns()).toBe(1);
  await expect(grid.locator("#sessao-aberta a[href='https://jrvalerio.github.io/sessao-aberta/']")).toHaveCount(1);
});
test("architecture controls and Portuguese wording", async ({ page }) => {
  await page.goto("/v2/architecture");
  await expect(page.locator(".react-flow__minimap")).toHaveCount(0);
  await page.locator("aside[aria-live=polite]").getByRole("button", { name: "Dados (MongoDB)", exact: true }).click();
  await expect(page.locator("aside[aria-live=polite]")).toContainText("Persistência de contexto");
  await page.goto("/v2/principles");
  await expect(page.getByRole("heading", { name: "Acessibilidade por padrão" })).toBeVisible();
  await page.goto("/v2/engineering/ADR-007-canvas-particles-v3");
  await expect(page.getByRole("heading", { name: /Partículas Canvas 2D/ })).toBeVisible();
  await page.goto("/v2/metrics");
  await expect(page.getByText("230,51 kB", {exact:true})).toBeVisible();
});

test("search reveals a new catalogue project", async ({ page }) => {
  await page.goto("/v2", {waitUntil: "networkidle"});
  await page.evaluate(() => window.dispatchEvent(new CustomEvent("jr:open-command-palette")));
  await page.getByRole("combobox").fill("Sessão Aberta");
  await page.getByRole("option", {name: /Sessão Aberta/i}).click();
  await expect(page).toHaveURL(/projetos#sessao-aberta/);
  await expect(page.locator("#sessao-aberta")).toBeInViewport();
  await page.evaluate(() => window.dispatchEvent(new CustomEvent("jr:open-command-palette")));
  await page.getByRole("combobox").fill("Fio & Forma");
  await page.getByRole("option", {name: /Fio & Forma/i}).click();
  await expect(page).toHaveURL(/projetos#fio-e-forma/);
  await expect(page.locator("#fio-e-forma")).toBeInViewport();
});
