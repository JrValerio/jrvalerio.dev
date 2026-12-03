import { expect, test } from "@playwright/test";

// The mobile nav hamburger is lg:hidden — not visible at default 1280px viewport.
// Tests use the custom event (jr:open-command-palette) which is also how the
// keyboard shortcut trigger works in production (Ctrl+K dispatches this event).

test.describe("Command palette", () => {
  test("opens via jr:open-command-palette custom event", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent("jr:open-command-palette"));
    });

    // cmdk renders the palette as role=dialog
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible({ timeout: 3000 });
  });

  test("Escape closes the palette", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent("jr:open-command-palette"));
    });

    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 3000 });

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible({ timeout: 2000 });
  });

  test("typing a query produces results", async ({ page }) => {
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent("jr:open-command-palette"));
    });

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible({ timeout: 3000 });

    await page.keyboard.type("projetos");

    const items = dialog.getByRole("option");
    await expect(items.first()).toBeVisible({ timeout: 2000 });
  });

  test("mobile: Ctrl+K opens palette on small viewport", async ({ page }) => {
    // Version A keeps search in the desktop bar; on a phone the kit's sheet holds the page links only.
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/v2/projetos", { waitUntil: "networkidle" });
    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 3000 });
  });
});
