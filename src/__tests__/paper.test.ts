import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HIDDEN_OASIS } from "@/content/hidden-oasis";
import { CITIES, sunAt } from "@/lib/paper/daylight";
import { contours } from "@/lib/paper/contours";
import { firstLight } from "@/lib/paper/first-light";
import { createHikers, fallPath, HIKERS } from "@/lib/paper/hikers";
import { placeInLane } from "@/lib/paper/road";
import { BUTTERFLY, LOOPS, placeOnRoute, ROUTE_LENGTH } from "@/lib/paper/butterfly";
import { BRIDGES, bridgeHeight, bridgePath } from "@/lib/paper/scene";
import { placeVars, shadowVars, skyVars, sunPosition, timeOfDay } from "@/lib/paper/light";

describe("the roads", () => {
  it("brings a vehicle back around, whichever way it drives", () => {
    expect(placeInLane(0.9, 0.2)).toBeCloseTo(0.1);
    expect(placeInLane(0.1, -0.2)).toBeCloseTo(0.9);
  });

  it("keeps the gap between two vehicles in a lane", () => {
    for (const gone of [-0.95, -0.3, 0, 0.4, 0.99]) {
      const gap = placeInLane(0.7, gone) - placeInLane(0.2, gone);
      expect(Math.abs(gap)).toBeCloseTo(0.5);
    }
  });
});

describe("the bridges", () => {
  it("are level at their points and never climb past them", () => {
    const points = [[0, 100], [100, 40], [200, 40]] as const;
    expect([0, 50, 100, 150].map((x) => bridgeHeight(points, x))).toEqual([100, 70, 40, 40]);
    expect(bridgeHeight(points, -50)).toBe(100);
    expect(bridgeHeight(points, 250)).toBe(40);
    expect(bridgePath(points)).toMatch(/^M0 100C33.3\d* 100 66.6\d* 40 100 40C/);
  });

  it("cross over each other", () => {
    const isTopAbove = (x: number) => bridgeHeight(BRIDGES.top.points, x) < bridgeHeight(BRIDGES.ramp.points, x);
    expect(isTopAbove(0)).toBe(false);
    expect(isTopAbove(420)).toBe(true);
  });

  it("have columns that reach down from the deck to the ground", () => {
    for (const { points, columns, ground } of Object.values(BRIDGES)) {
      for (const x of columns) expect(ground - bridgeHeight(points, x)).toBeGreaterThan(30);
    }
  });
});

describe("the butterfly", () => {
  it("has a loop in each corner that joins the road on the ground to the bridge", () => {
    const corners = LOOPS.map((loop) => loop[Math.floor(loop.length / 2)]).map(({ x, y }) => [Math.sign(x), Math.sign(y)]);
    expect(corners).toEqual([[1, 1], [1, -1], [-1, -1], [-1, 1]]);
    const ends = LOOPS.map((loop) => [loop[0].z, loop[loop.length - 1].z]);
    const { height } = BUTTERFLY;
    expect(ends).toEqual([[height, 0], [0, height], [height, 0], [0, height]]);
  });

  it("is one way around, with no jumps", () => {
    let last = placeOnRoute(ROUTE_LENGTH);
    for (let distance = 0; distance <= ROUTE_LENGTH; distance += 5) {
      const here = placeOnRoute(distance);
      expect(Math.hypot(here.x - last.x, here.y - last.y)).toBeLessThan(5.1);
      expect(Math.abs(here.z - last.z)).toBeLessThan(2);
      last = here;
    }
  });
});

describe("the light", () => {
  it("throws shadows away from the sun", () => {
    // The sun starts on the left, so shadows fall to the right, and the other way at the end.
    expect(Number(shadowVars(0)["--sx"])).toBeGreaterThan(0);
    expect(Number(shadowVars(1)["--sx"])).toBeLessThan(0);
    expect(Number(shadowVars(0.5)["--sx"])).toBeCloseTo(0);
  });

  it("makes the longest shadows when the sun is low", () => {
    const length = (sun: number) => Number(shadowVars(sun)["--long"]);
    expect(length(0)).toBeGreaterThan(length(0.5));
    expect(length(1)).toBeGreaterThan(length(0.5));
  });

  it("names the time of day", () => {
    expect([0, 0.5, 0.8, 1].map(timeOfDay)).toEqual(["Sunrise", "Daytime", "Sunset", "Night"]);
  });

  it("draws a sunrise when scripts are off", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const [name, value] of Object.entries({ ...skyVars(0.02, 0), ...shadowVars(0.02), ...placeVars(0.02) })) {
      if (name === "--ink-now") continue; // The stylesheet names the ground color here.
      const written = css.match(new RegExp(`${name}: ([^;]+);`))?.[1];
      const numbers = (text = "") => (text.match(/[\d.]+/g) ?? []).map(Number);
      expect(numbers(written), name).toEqual(numbers(value));
    }
  });

  it("keeps the whole sun on the screen", () => {
    const stage = { width: 390, height: 844, scene: 340, sun: 104 };
    for (const place of [0, 0.5, 1]) {
      const { x, y } = sunPosition(place, 0, stage);
      expect(x - 52).toBeGreaterThanOrEqual(0);
      expect(x + 52).toBeLessThanOrEqual(stage.width);
      expect(y - 52).toBeGreaterThan(0);
    }
  });
});

describe("the path of the sun", () => {
  it("stays beside the words on a laptop, all day", () => {
    const stage = { width: 1366, height: 768, scene: 560, sun: 171 };
    for (const place of [0, 0.25, 0.5, 1]) expect(sunPosition(place, 0, stage).x - 85).toBeGreaterThan(1366 * 0.55);
  });
});

describe("the sun for each visitor", () => {
  const SUNRISE = 0.02;
  const SUNSET = 0.86;
  const at = (time: string, zone: string, offset = 0) => sunAt(new Date(time), CITIES[zone], offset);

  it("rises and sets when it does in Dubai", () => {
    // 28 December 2026: about 7:02 AM and 5:37 PM. A few minutes off is fine.
    expect(at("2026-12-28T07:08:00+04:00", "Asia/Dubai")).toBeCloseTo(SUNRISE, 1);
    expect(at("2026-12-28T17:32:00+04:00", "Asia/Dubai")).toBeCloseTo(SUNSET, 1);
    expect(at("2026-12-28T18:00:00+04:00", "Asia/Dubai")).toBeGreaterThan(0.87);
    expect(at("2026-12-28T06:30:00+04:00", "Asia/Dubai")).toBeGreaterThan(0.87);
  });

  it("knows about the seasons", () => {
    // 8 PM in London is bright in June and dark in December. Sydney is the other way around.
    expect(at("2026-06-21T20:00:00+01:00", "Europe/London")).toBeLessThan(SUNSET);
    expect(at("2026-12-21T20:00:00Z", "Europe/London")).toBeGreaterThan(0.87);
    expect(at("2026-12-21T19:30:00+11:00", "Australia/Sydney")).toBeLessThan(SUNSET);
    expect(at("2026-06-21T19:30:00+10:00", "Australia/Sydney")).toBeGreaterThan(0.87);
  });

  it("guesses a 12 hour day for a time zone it doesn't know", () => {
    expect(at("2026-03-21T12:00:00+05:45", "Asia/Kathmandu", 345)).toBeCloseTo(0.44, 1);
    expect(at("2026-03-21T21:00:00+05:45", "Asia/Kathmandu", 345)).toBeGreaterThan(0.87);
  });

  it("always has somewhere to put the sun, all day and all year", () => {
    for (let hour = 0; hour < 24 * 366; hour += 5) {
      for (const zone of ["Europe/Helsinki", "Asia/Dubai", "Pacific/Auckland"]) {
        const place = sunAt(new Date(Date.UTC(2026, 0, 1, hour)), CITIES[zone], 0);
        expect(place).toBeGreaterThanOrEqual(0);
        expect(place).toBeLessThanOrEqual(1);
      }
    }
  });
});

describe("the script at the top of the page", () => {
  it("sets the same light as the rest of the page, with nothing but what is inside it", () => {
    const date = new Date("2026-12-28T17:15:00+04:00");
    const sun = sunAt(date, CITIES["Asia/Dubai"], 240);
    const vars: Record<string, string> = {};
    const style = { setProperty: (name: string, value: string) => (vars[name] = value) };
    const FixedDate = Object.assign(function () { return date; }, { UTC: Date.UTC });
    const FixedIntl = { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: "Asia/Dubai" }) }) };
    new Function("document", "Date", "Intl", firstLight)({ documentElement: { style } }, FixedDate, FixedIntl);
    expect(vars).toEqual({ ...shadowVars(sun), ...skyVars(sun, 0), ...placeVars(sun) });
  });
});

describe("the hikers on the map", () => {
  const isOnRoute = ({ x, y }: { x: number; y: number }) => /[a-z]/.test(HIDDEN_OASIS[y][x]);
  const wait = (hikers: ReturnType<typeof createHikers>) => {
    while (hikers.move(0.05));
  };
  const falls = (hikers: ReturnType<typeof createHikers>) => HIKERS.map((_, i) => hikers.pose(i).fall);

  it("stand on the route", () => {
    for (const hiker of HIKERS) expect(isOnRoute(hiker), `${hiker.x}, ${hiker.y}`).toBe(true);
  });

  it("jump first, then all but the guide fall off, and they come back", () => {
    const hikers = createHikers();
    hikers.react(true);
    hikers.move(0.2);
    expect(hikers.pose(1)).toMatchObject({ fall: 0, isSurprised: true });
    expect(hikers.pose(1).jump).toBeGreaterThan(1);
    wait(hikers);
    expect(falls(hikers)).toEqual([0, 1, 1, 1]);
    expect(hikers.pose(0).isSurprised).toBe(true);
    hikers.react(false);
    wait(hikers);
    expect(falls(hikers)).toEqual([0, 0, 0, 0]);
    expect(hikers.pose(0)).toEqual({ fall: 0, jump: 0, isSurprised: false });
  });

  it("don't jump to another place when the button is pressed halfway", () => {
    const hikers = createHikers();
    hikers.react(true);
    hikers.move(0.9);
    const before = falls(hikers);
    hikers.react(false);
    hikers.move(0.01);
    expect(falls(hikers)).toEqual(before);
  });

  it("are surprised but stay put with reduced motion", () => {
    const hikers = createHikers();
    hikers.reactStill(true);
    expect(hikers.pose(2)).toMatchObject({ fall: 0, isSurprised: true });
    expect(Math.abs(hikers.pose(2).jump)).toBeLessThan(0.001);
  });

  it("land on their feet", () => {
    expect(fallPath(0)).toEqual({ across: 0, down: 0, turn: 0 });
    expect(fallPath(1)).toEqual({ across: 1, down: 1, turn: 0 });
  });
});

describe("the map outlines", () => {
  const box = (size: number, low: number, high: number) =>
    Array.from({ length: size }, (_, y) =>
      Array.from({ length: size }, (_, x) => (x > 0 && y > 0 && x < size - 1 && y < size - 1 ? high : low)),
    );

  it("draws one closed outline around a hill", () => {
    const [hill, ...others] = contours(box(6, 0, 4), 2);
    expect(others).toEqual([]);
    for (const [x, y] of hill) {
      expect(Math.min(x, y)).toBeGreaterThan(0);
      expect(Math.max(x, y)).toBeLessThan(5);
    }
  });

  it("closes the outline at the edge of the map, and draws nothing above the top", () => {
    expect(contours(box(6, 4, 4), 2)).toHaveLength(1);
    expect(contours(box(6, 0, 4), 9)).toEqual([]);
  });

  it("has a full map to cut, with a route on it", () => {
    expect(new Set(HIDDEN_OASIS.map((row) => row.length)).size).toBe(1);
    expect(HIDDEN_OASIS.join("")).toMatch(/[a-z]/);
  });
});
