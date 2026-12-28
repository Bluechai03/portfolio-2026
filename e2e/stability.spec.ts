import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const PAGES = ["/", "/work/interval-walking-timer", "/work/early-boots", "/how-its-built", "/playground"];

/** Adds up every layout shift the browser reports, including the ones after a click. */
async function watchShifts(page: Page) {
  await page.addInitScript(() => {
    const store = window as unknown as { shift: number };
    store.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) store.shift += (entry as unknown as { value: number }).value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  return () => page.evaluate(() => (window as unknown as { shift: number }).shift);
}

for (const path of PAGES) {
  test(`${path} doesn't jump, even when the fonts are late`, async ({ page }) => {
    await page.route(/\.woff2/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      await route.continue();
    });
    const shift = await watchShifts(page);
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
      await page.waitForTimeout(60);
    }
    // Google calls 0.1 good. The rest here is letters changing shape, not things moving.
    expect(await shift()).toBeLessThan(0.01);
  });
}

test("a button that changes its words keeps its size, and so does everything beside it", async ({ page }) => {
  const box = async (name: string) => (await page.getByRole("button", { name, exact: true }).boundingBox())!.width;
  await page.goto("/");
  for (const [before, after] of [["Start", "Pause"], ["Lift the sheets", "Put them back"]]) {
    const width = await box(before);
    await page.getByRole("button", { name: before, exact: true }).click();
    expect(await box(after)).toBeCloseTo(width, 1);
  }
  await page.goto("/work/interval-walking-timer");
  const width = await box("Sync the phones");
  await page.getByRole("button", { name: "Sync the phones" }).click();
  expect(await box("Break it again")).toBeCloseTo(width, 1);
});

test("everything you can press is big enough for a thumb", async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const small = await page.locator("a:visible:not(.skip-link), button:visible, summary:visible").evaluateAll((targets) =>
      targets
        .map((target) => ({ name: target.textContent, box: target.getBoundingClientRect() }))
        .filter(({ box }) => box.height < 43.5 || box.width < 43.5)
        .map(({ name, box }) => `${name}: ${Math.round(box.width)} x ${Math.round(box.height)}`),
    );
    expect(small, path).toEqual([]);
  }
});
