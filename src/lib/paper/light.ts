// The light on the page comes from one number: how far the sun has crossed the sky, from 0 (sunrise) to 1 (night).
// These functions turn it into the values the stylesheet uses. They touch nothing on the page.

export type LightVars = Record<string, string>;
type Rgb = readonly number[];

export const NIGHTFALL = 0.87;

export function timeOfDay(sun: number) {
  if (sun > NIGHTFALL) return "Night";
  if (sun > 0.7) return "Sunset";
  if (sun < 0.24) return "Sunrise";
  return "Daytime";
}

/**
 * Everything here is inside one function because its code is also written into the page, where it runs before
 * the first paint (first-light.ts). It can't use anything from outside itself.
 */
export function makeLight() {
  const hex = (color: string): Rgb => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const css = (color: Rgb) => `rgb(${color.map(Math.round).join(" ")})`;
  const mix = (from: Rgb, to: Rgb, amount: number): Rgb => from.map((value, i) => value + (to[i] - value) * amount);

  /** 0 before `from`, 1 after `to`, and a soft S-curve between them. */
  const ramp = (from: number, to: number, value: number) => {
    const k = Math.min(1, Math.max(0, (value - from) / (to - from)));
    return k * k * (3 - 2 * k);
  };

  const SKY = { sunrise: hex("#ffbe9c"), morning: hex("#fde8c4"), day: hex("#aadbec"), sunset: hex("#f4a0ac"), night: hex("#241842") };
  const GROUND = hex("#3b1c4c");
  const PAPER = hex("#fff3da");

  /** The sheets of the scene, from far to near, by day and by night. */
  const SHEETS = {
    "--mountains": { day: hex("#f47b5f"), night: hex("#7b3f6d") },
    "--dunes": { day: hex("#f0a531"), night: hex("#a55f55") },
    "--oasis": { day: hex("#2f8a80"), night: hex("#1d5563") },
    "--palms": { day: hex("#1c5a66"), night: hex("#123a48") },
  };

  /** How far to one side the sun is: 1 at sunrise, 0 at noon, -1 at the end. Shadows fall the other way. */
  const sideOf = (sun: number) => 1 - 2 * sun;

  const heightOf = (sun: number) => Math.sin(Math.PI * (0.08 + sun * 0.84));

  /** Where shadows fall. Every part of the page uses these. */
  function shadowVars(sun: number): LightVars {
    const side = sideOf(sun);
    return {
      "--sx": (side * 1.15).toFixed(3),
      "--skew": `${(side * 62).toFixed(1)}deg`,
      "--long": (1.05 - heightOf(sun) * 0.72).toFixed(2),
    };
  }

  /** The colors of the sky and the scene. `night` goes from 0 to 1. */
  function skyVars(sun: number, night: number): LightVars {
    const side = sideOf(sun);
    const dawn = 1 - ramp(0.05, 0.24, sun);
    const dusk = ramp(0.66, 0.86, sun);
    // Peach and blue make gray halfway, so the sky passes through a pale morning yellow instead.
    const morning = mix(mix(SKY.day, SKY.sunrise, dawn), SKY.morning, 2.8 * dawn * (1 - dawn));
    const sky = mix(mix(morning, SKY.sunset, dusk), SKY.night, night);
    const vars: LightVars = {
      "--sky": css(sky),
      "--ink-now": css(mix(GROUND, PAPER, night)),
      "--night": night.toFixed(3),
      "--city": css(mix(mix(sky, GROUND, 0.2), SKY.day, night * 0.16)),
      // The side of each mountain that faces away from the sun is darker.
      "--facet-right": Math.max(0.03, side * 0.34 + 0.06).toFixed(2),
      "--facet-left": Math.max(0.03, -side * 0.34 + 0.06).toFixed(2),
    };
    for (const [name, color] of Object.entries(SHEETS)) {
      const day = mix(mix(color.day, SKY.sunrise, dawn * 0.16), SKY.sunset, dusk * 0.16);
      vars[name] = css(mix(day, color.night, night));
    }
    return vars;
  }

  /** Where the sun is across the sky and how high, for the stylesheet to place it before the page's script runs. */
  function placeVars(sun: number): LightVars {
    return { "--sun": sun.toFixed(4), "--height": heightOf(sun).toFixed(4) };
  }

  return { sideOf, heightOf, shadowVars, skyVars, placeVars };
}

export const { sideOf, heightOf, shadowVars, skyVars, placeVars } = makeLight();

export type Stage = {
  width: number;
  height: number;
  /** Height of the drawn scene, once it is scaled to cover its box. */
  scene: number;
  sun: number;
};

/** Where the middle of the sun starts, and how far it goes to the right. On a wide screen it stays beside the words. */
export function sunTrack({ width, sun }: Stage) {
  const margin = Math.max(width * 0.1, sun / 2 + 10);
  const start = width < 700 ? margin : width * 0.62;
  return { start, length: width - margin - start };
}

/** Where the middle of the sun is, in pixels. At night the moon sits high, but on a phone it stays under the links. */
export function sunPosition(sun: number, night: number, stage: Stage) {
  const { start, length } = sunTrack(stage);
  const [reach, moon] = stage.width < 700 ? [0.34, 0.78] : [0.5, 0.96];
  return {
    x: start + sun * length,
    y: stage.height - stage.scene * ((0.5 + reach * heightOf(sun)) * (1 - night) + moon * night),
  };
}
