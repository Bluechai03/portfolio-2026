import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HIDDEN_OASIS } from "@/content/hidden-oasis";
import { contours } from "@/lib/paper/contours";
import { shadowVars, skyVars, sunPosition, timeOfDay } from "@/lib/paper/light";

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

  it("starts the page at the sunrise the stylesheet draws before the script runs", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const [name, value] of Object.entries({ ...skyVars(0.02, 0), ...shadowVars(0.02) })) {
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
