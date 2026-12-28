import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { strutCaseStudy } from "@/content/strut-case-study";
import { offsetFromSamples } from "@/lib/server-clock";
import { clockText, intervalAt, WALK_SECONDS } from "@/lib/strut-walk";

describe("the shared countdown demo", () => {
  it("shows the same code that it runs", () => {
    const rooms = strutCaseStudy.sections.find((section) => section.id === "rooms");
    const code = rooms && "how" in rooms ? rooms.how.code : "missing";
    expect(readFileSync("src/lib/server-clock.ts", "utf8")).toContain(code);
  });

  it("trusts the quickest answer", () => {
    // This phone is 45 seconds fast. The slow answer would be wrong by 400 milliseconds.
    const slow = { sentAt: 45_000, receivedAt: 46_000, server: 900 };
    const quick = { sentAt: 47_000, receivedAt: 47_040, server: 2_020 };
    expect(offsetFromSamples([slow, quick])).toBe(-45_000);
  });

  it("has nothing to say without an answer", () => {
    expect(offsetFromSamples([])).toBeNull();
  });
});

describe("the timer demo", () => {
  it("switches every 3 minutes, ten times", () => {
    expect([0, 179, 180, 359, 360].map(intervalAt)).toEqual([0, 0, 1, 1, 2]);
    expect(intervalAt(WALK_SECONDS)).toBe(9);
  });

  it("writes the time like a clock", () => {
    expect([180, 61, 9, 0].map(clockText)).toEqual(["3:00", "1:01", "0:09", "0:00"]);
  });
});
