import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

test.use({ timezoneId: "Asia/Dubai" });

const NOON = new Date("2026-12-28T12:20:00+04:00");

const sunOnPage = (page: Page) => page.locator(".hero").getByRole("slider", { name: "Move the sun" });
const skyNow = (page: Page) => page.locator(".hero").evaluate((hero) => getComputedStyle(hero).backgroundColor);

/** The slider in the corner. On a phone it waits behind a small sun. */
async function cornerSlider(page: Page) {
  const open = page.getByRole("button", { name: "Show the sun slider" });
  await expect(page.locator(".sun-dock")).toBeVisible();
  if (await open.isVisible()) await open.click();
  return page.locator(".sun-dock").getByRole("slider", { name: "Move the sun" });
}

/** Waits for the sun to stop rising. */
async function openHome(page: Page) {
  await page.clock.setFixedTime(NOON);
  await page.goto("/");
  await expect(page.locator(".sun-hint")).toHaveAttribute("data-ready", "");
}

test.describe("the sun", () => {
  test("can be dragged across the sky, and the light changes with it", async ({ page }) => {
    await openHome(page);
    const sun = sunOnPage(page);
    const day = await skyNow(page);
    const box = (await sun.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(page.viewportSize()!.width - 2, box.y, { steps: 5 });
    await page.mouse.up();
    await expect(sun).toHaveAttribute("aria-valuetext", "Night");
    await expect.poll(() => skyNow(page)).not.toBe(day);
    await expect(page.locator(".sun-hint")).toHaveCSS("opacity", "0");
  });

  test("moves with the keyboard", async ({ page }) => {
    await openHome(page);
    const sun = sunOnPage(page);
    await sun.focus();
    await page.keyboard.press("Home");
    await expect(sun).toHaveAttribute("aria-valuetext", "Sunrise");
    await page.keyboard.press("ArrowRight");
    await expect(sun).toHaveAttribute("aria-valuenow", "4");
    await page.keyboard.press("End");
    await expect(sun).toHaveAttribute("aria-valuetext", "Night");
  });

  test("has a small slider once the big one is off the screen", async ({ page }) => {
    await openHome(page);
    await expect(page.locator(".sun-dock")).toBeHidden();
    await page.locator("#about").scrollIntoViewIfNeeded();
    // On a phone it steps aside on the way down, and comes back on the way up.
    await page.waitForTimeout(100);
    await page.evaluate(() => window.scrollBy({ top: -60, behavior: "instant" }));
    const slider = await cornerSlider(page);
    await expect(slider).toBeVisible();
    const shadow = () => page.locator("#about").evaluate((el) => el.style.getPropertyValue("--sx"));
    const before = await shadow();
    await slider.fill("5");
    await expect.poll(shadow).not.toBe(before);
  });

  test("keeps the moon clear of the links at night", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-28T21:00:00+04:00"));
    await page.goto("/");
    await expect(page.locator(".sun-hint")).toHaveAttribute("data-ready", "");
    const moon = (await page.locator(".sun-disc").boundingBox())!;
    for (const link of await page.locator(".hero-links a").all()) {
      const box = (await link.boundingBox())!;
      const isApart = box.x + box.width <= moon.x || box.y + box.height <= moon.y;
      expect(isApart, (await link.textContent())!).toBe(true);
    }
  });

  test("moves its small button out of the way while you read down on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "A wide screen has room for the slider.");
    await page.goto("/how-its-built");
    const button = page.getByRole("button", { name: "Show the sun slider" });
    const scrollBy = (top: number) => page.evaluate((y) => window.scrollBy({ top: y, behavior: "instant" }), top);
    await expect(button).toBeVisible();
    await scrollBy(600);
    await expect(button).toBeHidden();
    await scrollBy(-200);
    await expect(button).toBeVisible();
  });

  test("is on the other pages too, and stays where you left it", async ({ page }) => {
    await openHome(page);
    await sunOnPage(page).focus();
    await page.keyboard.press("Home");
    await page.getByRole("link", { name: "Read the case study" }).click();
    await expect(page).toHaveURL(/interval-walking-timer$/);
    await expect(await cornerSlider(page)).toHaveValue("0");
  });
});

test.describe("the time of day", () => {
  for (const [time, name] of [
    ["2026-12-28T07:30:00+04:00", "Sunrise"],
    ["2026-12-28T12:20:00+04:00", "Daytime"],
    ["2026-12-28T17:15:00+04:00", "Sunset"],
    ["2026-12-28T21:00:00+04:00", "Night"],
  ]) {
    test(`is ${name.toLowerCase()} at ${time.slice(11, 16)} in Dubai in December`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(time));
      await page.goto("/");
      await expect(sunOnPage(page)).toHaveAttribute("aria-valuetext", name);
    });
  }

  for (const time of ["2026-12-28T12:20:00+04:00", "2026-12-28T21:00:00+04:00"]) {
    test(`is right from the first paint at ${time.slice(11, 16)}, before the site's script runs`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(time));
      let letScriptsGo = () => {};
      const scriptsMayGo = new Promise<void>((resolve) => (letScriptsGo = resolve));
      await page.route(/\/_next\/.*\.js/, async (route) => {
        await scriptsMayGo;
        await route.continue();
      });
      await page.goto("/", { waitUntil: "commit" });
      const sun = sunOnPage(page);
      await expect(sun).toBeVisible();
      const sky = await skyNow(page);
      const box = (await sun.boundingBox())!;
      letScriptsGo();
      await expect(page.locator(".sun-hint")).toHaveAttribute("data-ready", "");
      expect(await skyNow(page)).toBe(sky);
      const after = (await sun.boundingBox())!;
      expect(Math.abs(after.x - box.x)).toBeLessThan(1);
      expect(Math.abs(after.y - box.y)).toBeLessThan(1);
    });
  }

  for (const time of ["2026-12-28T12:20:00+04:00", "2026-12-28T17:35:00+04:00", "2026-12-28T21:00:00+04:00"]) {
    test(`has "Drag me!" inside its circle at ${time.slice(11, 16)}`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(time));
      await page.goto("/");
      const hint = page.locator(".sun-hint");
      await expect(hint).toHaveCSS("opacity", "1");
      const [sun, words] = [(await sunOnPage(page).boundingBox())!, (await hint.locator("span").boundingBox())!];
      const [x, y, radius] = [sun.x + sun.width / 2, sun.y + sun.height / 2, sun.width / 2];
      for (const cornerX of [words.x, words.x + words.width]) {
        for (const cornerY of [words.y, words.y + words.height]) {
          expect(Math.hypot(cornerX - x, cornerY - y)).toBeLessThanOrEqual(radius);
        }
      }
    });
  }
});

test("the cars and scooters drive both ways, and the café is on the screen", async ({ page }) => {
  await openHome(page);
  const places = () => page.locator(".hero .vehicle").evaluateAll((all) => all.map((vehicle) => new DOMMatrix(getComputedStyle(vehicle).transform).e));
  const before = await places();
  await page.waitForTimeout(500);
  const moved = (await places()).map((x, i) => x - before[i]);
  expect(moved.some((by) => by > 2)).toBe(true);
  expect(moved.some((by) => by < -2)).toBe(true);
  const cafe = (await page.locator(".cafe-walls").boundingBox())!;
  expect(cafe.x).toBeGreaterThan(0);
  expect(cafe.x + cafe.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("the interchange has four levels, and a car climbs from the ground onto the bridge", async ({ page }) => {
  await openHome(page);
  const levels = await page.locator(".interchange-layer").evaluateAll((all) => all.map((layer) => Number(getComputedStyle(layer).zIndex)));
  expect(levels).toEqual([0, 1000, 2000, 3000]);
  const levelsOf = (drive: string) =>
    page.locator(`.interchange [data-drive="${drive}"]`).evaluateAll((all) => all.map((car) => Math.floor(Number((car as SVGSVGElement).style.zIndex) / 1000)));
  // The highway is under everything, the bridge is over it, and the metro is over them all.
  expect(new Set(await levelsOf("highwayRight"))).toEqual(new Set([0]));
  expect(new Set(await levelsOf("bridgeLeft"))).toEqual(new Set([2]));
  expect(new Set(await levelsOf("metro"))).toEqual(new Set([3]));
  const seen = new Set<number>();
  await expect
    .poll(async () => (await levelsOf("loop")).reduce((all, level) => all.add(level), seen).size, { timeout: 15_000, intervals: [100] })
    .toBeGreaterThan(1);
});

test("the scooters, the cars and the café are drawn to one scale", async ({ page }) => {
  await openHome(page);
  const near = page.locator(".hero .traffic").last().locator(".vehicle");
  const sizes = await near.evaluateAll((all) =>
    all.map((vehicle) => {
      const { width, height } = vehicle.querySelector(".vehicle-body")!.getBoundingClientRect();
      return { width, height };
    }),
  );
  const cars = sizes.filter(({ width, height }) => width > height * 1.5);
  const scooters = sizes.filter(({ width, height }) => width <= height * 1.5);
  expect([cars.length, scooters.length]).toEqual([3, 2]);
  const walls = (await page.locator(".cafe-walls").boundingBox())!;
  for (const car of cars) {
    for (const scooter of scooters) expect(scooter.width).toBeLessThan(car.width / 2);
    expect(walls.width).toBeLessThan(car.width * 1.5);
  }
});

test.describe("things to try", () => {
  test("the Strut timer starts, pauses and switches pace", async ({ page }) => {
    await page.goto("/");
    const clock = page.locator(".timer-clock");
    await page.getByRole("button", { name: "Start", exact: true }).click();
    await expect(clock).not.toHaveText("3:00");
    await page.getByRole("button", { name: "Pause" }).click();
    const paused = await clock.textContent();
    await page.waitForTimeout(300);
    await expect(clock).toHaveText(paused!);
    await page.getByRole("button", { name: "Start", exact: true }).click();
    // 3 minutes take 12 seconds here.
    await expect(page.locator(".timer-pace")).toHaveText("Walk slow", { timeout: 15_000 });
  });

  test("the Strut walker comes back around before the round is over", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Start", exact: true }).click();
    const walkerX = () => page.locator(".strut .walker").evaluate((walker) => walker.getBoundingClientRect().x);
    // They start near the middle and walk to the right, so the left side means they came back around.
    await expect.poll(walkerX, { timeout: 12_000, intervals: [100] }).toBeLessThan(60);
    await expect(page.locator(".timer-pace")).toHaveText("Walk fast");
  });

  test("syncing the phones makes the three countdowns agree", async ({ page }) => {
    await page.goto("/work/interval-walking-timer");
    const clocks = page.locator(".phone-screen b");
    const spread = async () => {
      const seconds = (await clocks.allTextContents()).map((text) => {
        const [minutes, rest] = text.split(":").map(Number);
        return minutes * 60 + rest;
      });
      return Math.max(...seconds) - Math.min(...seconds);
    };
    expect(await spread()).toBeGreaterThan(10);
    await page.getByRole("button", { name: "Sync the phones" }).click();
    await expect(page.getByRole("status")).toContainText("They agree to within");
    await expect.poll(spread).toBeLessThanOrEqual(1);
    await page.getByRole("button", { name: "Break it again" }).click();
    await expect.poll(spread).toBeGreaterThan(10);
  });

  test("the map turns, and its sheets lift and go back", async ({ page }) => {
    await openHome(page); // The map's shadows stop moving when the sun does.
    const map = page.getByRole("img", { name: /Hidden Oasis/ });
    await map.scrollIntoViewIfNeeded();
    const picture = () => map.evaluate((canvas) => (canvas as HTMLCanvasElement).toDataURL());
    const settled = async () => {
      let last = "";
      await expect
        .poll(async () => {
          const now = await picture();
          const same = now === last;
          last = now;
          return same;
        }, { intervals: [250] })
        .toBe(true);
      return last;
    };
    const first = await settled();
    await page.getByRole("button", { name: "Lift the sheets" }).click();
    await page.waitForTimeout(400);
    expect(await settled()).not.toBe(first);
    await page.getByRole("button", { name: "Put them back" }).click();
    await page.waitForTimeout(400);
    expect(await settled()).toBe(first);
    await page.getByRole("button", { name: "Turn the map" }).click();
    await page.waitForTimeout(400);
    expect(await settled()).not.toBe(first);
  });

  test("the email address can be copied", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");
    await page.getByRole("button", { name: "Copy email" }).click();
    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("@");
  });
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("nothing moves by itself, and the sun still works", async ({ page }) => {
    await openHome(page);
    const places = () => page.locator(".hero .vehicle").evaluateAll((all) => all.map((vehicle) => vehicle.getAttribute("style")));
    await expect(page.locator(".hero .vehicle").first()).toHaveCSS("opacity", "1");
    const before = await places();
    await page.waitForTimeout(400);
    expect(await places()).toEqual(before);
    const typing = await page.locator(".cafe").evaluate((cafe) => cafe.getAnimations({ subtree: true }).length);
    expect(typing).toBe(0);
    await sunOnPage(page).focus();
    await page.keyboard.press("End");
    await expect(sunOnPage(page)).toHaveAttribute("aria-valuetext", "Night");
    await expect.poll(() => skyNow(page)).toBe("rgb(36, 24, 66)");
  });
});
