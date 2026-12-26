import { expect, test } from "@playwright/test";

const field = 'canvas[data-particle-field="v3"]';

test("V3 draws and animates without intercepting page controls", async ({ page }) => {
  await page.goto("/v2");
  const canvas = page.locator(field);
  await expect(canvas).toHaveCount(1);
  await expect(canvas).toHaveCSS("pointer-events", "none");
  await expect(canvas).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("heading", { name: "Amaro Junior" })).toBeVisible();
  const first = await canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
  await page.mouse.move(850, 350);
  await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL())).not.toBe(first);

  await page.locator('input[name="jr-theme"]').nth(1).check();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(canvas).toHaveCount(1);
  await page.locator('a[href="/v2/projetos"]').first().click();
  await expect(page).toHaveURL(/\/v2\/projetos$/);
  await expect(canvas).toHaveCSS("opacity", "0.18");
});

test("reduced motion renders a static field on mobile and localized home", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en-gb/v2");
  const canvas = page.locator(field);
  await expect(canvas).toHaveCount(1);
  const first = await canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
  await page.mouse.move(120, 300);
  await page.waitForTimeout(350);
  expect(await canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL())).toBe(first);
  await expect(page.getByRole("heading", { name: "Amaro Junior" })).toBeVisible();
  await expect(canvas).toHaveCSS("pointer-events", "none");
});
