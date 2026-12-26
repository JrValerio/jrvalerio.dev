import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";

// The existing particle-field.spec checks the real page integration. This
// isolates the exact same engine from asynchronous Next.js hydration and
// compares three time-matched contexts to prove the pointer is causal.
test("pointer changes the field compared with a time-matched idle control", async ({ browser }) => {
  const source = readFileSync(resolve("src/components/background/particle-field.mjs"), "utf8");
  const render = async (move: boolean) => {
    const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.setContent('<style>body{margin:0}canvas{display:block;width:1000px;height:800px;pointer-events:none}</style><canvas></canvas>');
    await page.clock.install({ time: new Date("2026-12-26T12:00:00Z") });
    await page.clock.pauseAt(new Date("2026-12-26T12:00:01Z"));
    await page.evaluate(async (code) => {
      const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
      const { mountParticleField } = await import(url);
      mountParticleField(document.querySelector("canvas"), { isDark: false });
      URL.revokeObjectURL(url);
    }, source);
    await page.clock.runFor(100);
    if (move) await page.mouse.move(875, 200);
    await page.clock.runFor(450);
    const pixels = await page.locator("canvas").evaluate((el: HTMLCanvasElement) => el.toDataURL());
    await context.close();
    return pixels;
  };

  const baseline = await render(false);
  expect(await render(false)).toBe(baseline);
  expect(await render(true)).not.toBe(baseline);
});
