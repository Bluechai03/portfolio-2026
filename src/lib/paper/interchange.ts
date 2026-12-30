// The interchange behind the café, with the levels of a real one on Sheikh Zayed Road: a wide highway on the ground,
// a bridge of two decks across it, ramps that climb from one to the other, and the metro on columns above it all.
// Roads are worked out from above and then seen from the side.

/** How much the ground is pressed down to look like it does from the side. */
export const FLAT = 0.4;

/** How high the bridges and the metro are. */
export const BRIDGE = 32;
export const METRO = 66;

/** `x` and `y` are from above, and `z` is how high it is. `layer` is what it is drawn and driven on, from the ground up. */
export type Place = { x: number; y: number; z: number; layer: number };

type Point = readonly [x: number, ground: number, z: number];

/** A smooth line through a few points. `ground` is where the ground under the point is in the drawing. */
function through(points: readonly Point[], layer: number): Place[] {
  const all = points.map(([x, ground, z]) => [x, ground / FLAT, z]);
  const at = all.reduce<number[]>((sum, [x, y], i) => [...sum, i ? sum[i - 1] + Math.hypot(x - all[i - 1][0], y - all[i - 1][1]) : 0], []);
  const slopes = all.map((_, i) => {
    const [before, after] = [Math.max(0, i - 1), Math.min(all.length - 1, i + 1)];
    return [0, 1, 2].map((axis) => (all[after][axis] - all[before][axis]) / (at[after] - at[before]));
  });
  const places: Place[] = [];
  for (let i = 1; i < all.length; i++) {
    const long = at[i] - at[i - 1];
    const count = Math.ceil(long / 12);
    for (let step = i === 1 ? 0 : 1; step <= count; step++) {
      const t = step / count;
      const [x, y, z] = [0, 1, 2].map(
        (axis) =>
          (1 + 2 * t) * (1 - t) ** 2 * all[i - 1][axis] +
          t * (1 - t) ** 2 * long * slopes[i - 1][axis] +
          t * t * (3 - 2 * t) * all[i][axis] +
          t * t * (t - 1) * long * slopes[i][axis],
      );
      places.push({ x, y, z: Math.max(0, z), layer });
    }
  }
  return places;
}

/** The same line, moved to its right by this much, seen in the direction it goes. */
export function beside(line: Place[], by: number): Place[] {
  return line.map((place, i) => {
    const [before, after] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    const long = Math.hypot(after.x - before.x, after.y - before.y);
    return { ...place, x: place.x - (by * (after.y - before.y)) / long, y: place.y + (by * (after.x - before.x)) / long };
  });
}

/** Half as wide as each road is. */
export const HALF = { highway: 56, deck: 15, ramp: 13, metro: 9 } as const;

export const HIGHWAY_LINE = through(
  [[-90, 482, 0], [300, 475, 0], [480, 455, 0], [650, 420, 0], [820, 385, 0], [1000, 364, 0], [1530, 354, 0]],
  0,
);
const BRIDGE_LINE = through(
  [[-90, 375, BRIDGE], [280, 374, BRIDGE], [480, 388, BRIDGE], [650, 420, BRIDGE], [820, 460, BRIDGE], [1000, 482, BRIDGE], [1530, 492, BRIDGE]],
  2,
);
/** One deck for each direction, with a gap between them. The far one goes to the left. */
export const DECKS = [beside(BRIDGE_LINE, -19), beside(BRIDGE_LINE, 19)];

/** Leaves the highway, goes under the bridge, and climbs around the garden on the left onto the near deck. */
export const LOOP = through(
  [[640, 410, 0], [530, 431, 0], [430, 439, 1], [340, 435, 7], [288, 419, 15], [322, 401, 23], [410, 395, 29], [510, 403, BRIDGE], [610, 419, BRIDGE]],
  1,
).map((place) => ({ ...place, layer: place.z > 1.5 ? 2 : 1 }));

const CLIMB = LOOP.findIndex((place) => place.layer === 2);
/** The two pieces of the loop, drawn on two layers. They share a bit, so there is no gap between them. */
export const LOOP_START = LOOP.slice(0, CLIMB + 1);
export const LOOP_CLIMB = LOOP.slice(CLIMB - 1);

/** Leaves the highway, goes under the bridge, turns back on itself and crosses over the highway to the left. */
export const FLYOVER = through(
  [[440, 476, 0], [560, 470, 0], [660, 461, 0], [750, 452, 0], [820, 446, 5], [874, 433, 14], [878, 411, 25], [820, 389, BRIDGE], [730, 368, BRIDGE], [610, 350, BRIDGE], [450, 346, BRIDGE], [250, 351, BRIDGE], [-90, 353, BRIDGE]],
  1,
);

/** Starts on the ground at the back, crosses over the highway and comes down toward us. */
export const SWEEP = through(
  [[-90, 346, 0], [300, 344, 0], [560, 336, 0], [760, 336, 10], [920, 342, 27], [1040, 354, BRIDGE], [1130, 376, BRIDGE], [1200, 408, BRIDGE], [1310, 440, BRIDGE], [1530, 458, BRIDGE]],
  1,
);

export const METRO_LINE = through(
  [[-90, 508, METRO], [300, 500, METRO], [650, 469, METRO], [1000, 428, METRO], [1530, 396, METRO]],
  3,
);

/** Where a place is in the drawing. */
export const seen = ({ x, y, z }: Place) => ({ x, y: y * FLAT - z });

const write = (places: Place[]) => `M${places.map(seen).map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;

export const linePath = write;
export const onGround = (line: Place[]) => line.map((place) => ({ ...place, z: 0 }));

/** The surface of a road, this wide on both sides of its middle. */
export const surfacePath = (line: Place[], half: number) => `${write([...beside(line, half), ...beside(line, -half).reverse()])}Z`;

export const areaPath = (line: Place[]) => `${write(onGround(line))}Z`;

/** The distance from above between a place and the middle of a road. */
const awayFrom = (line: Place[], { x, y }: Place) => Math.min(...line.map((place) => Math.hypot(place.x - x, place.y - y)));

/** The parts of the roads that lie on the ground, which no column may stand on. */
const LOW_ROADS = [
  { line: HIGHWAY_LINE, half: HALF.highway },
  ...[LOOP, FLYOVER, SWEEP].map((line) => ({ line: line.filter(({ z }) => z < 16), half: HALF.ramp })),
];

/** Where the columns under a road stand, about this far apart. */
export function columnPlaces(line: Place[], apart: number) {
  const places: Place[] = [];
  let gone = apart / 2;
  line.forEach((place, i) => {
    if (i) gone += Math.hypot(place.x - line[i - 1].x, place.y - line[i - 1].y);
    if (gone < apart || place.z < 16) return;
    if (LOW_ROADS.some((road) => road.line !== line && awayFrom(road.line, place) < road.half + 5)) return;
    places.push(place);
    gone = 0;
  });
  return places;
}

/** The drive from one road onto the next: each part is left at its end. */
const join = (...parts: Place[][]) => parts.flat();
const nearest = (line: Place[], to: Place) => line.reduce((best, place, i) => (awayFrom([place], to) < awayFrom([line[best]], to) ? i : best), 0);
/** The part of a road before or after a place, with a little room to change lanes. */
const until = (line: Place[], to: Place) => line.slice(0, Math.max(1, nearest(line, to) - 4));
const after = (line: Place[], from: Place) => line.slice(nearest(line, from) + 4);
const end = (line: Place[]) => line[line.length - 1];

/** A lane of the highway. People drive on the right, so the near side goes to the right. */
const highwayLane = (by: number) => (by > 0 ? beside(HIGHWAY_LINE, by) : beside(HIGHWAY_LINE, by).reverse());

/** The drives a vehicle can take, from one side of the scene to the other. The lanes at the edge are for the ramps. */
export const DRIVES = {
  highwayRight: highwayLane(14),
  highwayRightFast: highwayLane(30),
  highwayLeft: highwayLane(-14),
  highwayLeftFast: highwayLane(-30),
  bridgeLeft: [...DECKS[0]].reverse(),
  bridgeRight: DECKS[1],
  loop: join(until(highwayLane(-44), LOOP[0]), LOOP, after(DECKS[1], end(LOOP))),
  flyover: join(until(highwayLane(44), FLYOVER[0]), FLYOVER),
  sweep: SWEEP,
  metro: METRO_LINE,
} as const satisfies Record<string, Place[]>;

/** How far along a drive each of its places is. */
export const distances = (line: Place[]) => {
  let gone = 0;
  return line.map(({ x, y }, i) => (gone += i ? Math.hypot(x - line[i - 1].x, y - line[i - 1].y) : 0));
};

/** Drives that end on the same road. They take turns of the same length, so a car never meets another where they join. */
export const SAME_TURN: Partial<Record<keyof typeof DRIVES, keyof typeof DRIVES>> = { bridgeRight: "loop" };

/** Where you are after driving this far, and which way you go in the drawing. */
export function placeAt(line: Place[], along: number[], distance: number) {
  const found = along.findIndex((there) => there >= distance);
  const next = found === -1 ? line.length - 1 : Math.max(1, found);
  const [from, to] = [line[next - 1], line[next]];
  const long = along[next] - along[next - 1];
  const t = (distance - along[next - 1]) / long;
  const between = (key: "x" | "y" | "z") => from[key] + (to[key] - from[key]) * t;
  const [start, stop] = [seen(from), seen(to)];
  const place: Place = { x: between("x"), y: between("y"), z: between("z"), layer: from.layer };
  return { ...place, across: (stop.x - start.x) / long, down: (stop.y - start.y) / long };
}
