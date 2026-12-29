// The interchange people in Dubai call a butterfly: one road on the ground, one on a bridge over it, and a loop in each
// corner that climbs from one to the other. It is worked out from above, around its middle, and then seen from the side.

/** `flat` presses the ground down to how it looks from the side. `height` is how high the bridge is. */
export const BUTTERFLY = { x: 724, y: 422, flat: 0.36, height: 38, gap: 12 } as const;

/** A place on the road: `x` and `y` from above, and `z` how high it is. */
export type Place = { x: number; y: number; z: number };

const START = 26;
const MIDDLE = 112;
const RADIUS = 70;

const smooth = (t: number) => t * t * (3 - 2 * t);
const steps = (count: number) => Array.from({ length: count + 1 }, (_, i) => i / count);

const curve = (points: number[][]) =>
  steps(8).map((t) => {
    const weights = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
    return [0, 1].map((axis) => points.reduce((sum, point, i) => sum + point[axis] * weights[i], 0));
  });

/** The loop at the front right, from above. It leaves the bridge, turns right all the way around and ends on the road below. */
const LOOP = (() => {
  const { gap } = BUTTERFLY;
  const near = MIDDLE - RADIUS;
  const around = steps(36).map((t) => {
    const angle = -Math.PI / 2 + t * 1.5 * Math.PI;
    return [MIDDLE + RADIUS * Math.cos(angle), MIDDLE + RADIUS * Math.sin(angle)];
  });
  return [
    ...curve([[START, gap], [START + 40, gap], [MIDDLE - 40, near], [MIDDLE, near]]).slice(0, -1),
    ...around,
    ...curve([[near, MIDDLE], [near, MIDDLE - 40], [gap, START + 40], [gap, START]]).slice(1),
  ];
})();

/** The four loops, each a quarter turn from the last, so they take turns going down and up. */
export const LOOPS: Place[][] = [0, 1, 2, 3].map((turns) =>
  LOOP.map((point, i) => {
    let [x, y] = point;
    for (let turn = 0; turn < turns; turn++) [x, y] = [y, -x];
    const climbed = smooth(i / (LOOP.length - 1));
    return { x, y, z: BUTTERFLY.height * (turns % 2 ? climbed : 1 - climbed) };
  }),
);

const ROUTE = [...LOOPS.flat(), LOOPS[0][0]];
const DISTANCES = ROUTE.reduce<number[]>((all, { x, y }, i) => {
  all.push(i ? all[i - 1] + Math.hypot(x - ROUTE[i - 1].x, y - ROUTE[i - 1].y) : 0);
  return all;
}, []);

/** How long one drive around all four loops is. The last loop joins the first. */
export const ROUTE_LENGTH = DISTANCES[DISTANCES.length - 1];

/** Where you are after driving this far, and `across`: 1 when you drive to the right, -1 to the left, 0 to or from us. */
export function placeOnRoute(distance: number): Place & { across: number } {
  const next = Math.max(1, DISTANCES.findIndex((there) => there >= distance));
  const [from, to] = [ROUTE[next - 1], ROUTE[next]];
  const long = DISTANCES[next] - DISTANCES[next - 1];
  const t = (distance - DISTANCES[next - 1]) / long;
  const between = (key: keyof Place) => from[key] + (to[key] - from[key]) * t;
  return { x: between("x"), y: between("y"), z: between("z"), across: (to.x - from.x) / long };
}

/** Where a place is in the drawing. */
export const seen = ({ x, y, z }: Place) => ({ x: BUTTERFLY.x + x, y: BUTTERFLY.y + y * BUTTERFLY.flat - z });

const write = (places: Place[]) =>
  `M${places.map(seen).map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

/** The ground inside a loop. */
export const grassPath = (loop: Place[]) => write(loop.map((place) => ({ ...place, z: 0 })));

/** The surface of a loop, this wide on both sides of its middle. With `isShadow` it lies on the ground. */
export function surfacePath(loop: Place[], half: number, isShadow = false) {
  const side = (way: number) =>
    loop.map(({ x, y, z }, i) => {
      const [before, after] = [loop[Math.max(0, i - 1)], loop[Math.min(loop.length - 1, i + 1)]];
      const long = Math.hypot(after.x - before.x, after.y - before.y);
      return { x: x - (way * half * (after.y - before.y)) / long, y: y + (way * half * (after.x - before.x)) / long, z: isShadow ? 0 : z };
    });
  return write([...side(1), ...side(-1).reverse()]);
}

/** The part of a loop between the two roads. Only this part has edges, so a loop opens onto the roads it joins. */
export const betweenRoads = (loop: Place[]) =>
  loop.filter(({ x, y }) => Math.abs(x) > 2 * BUTTERFLY.gap + 6 && Math.abs(y) > 2 * BUTTERFLY.gap + 4);

/** Where the columns under a loop stand: only where it is high enough for one. */
export const columnPlaces = (loop: Place[]) => betweenRoads(loop).filter(({ z }, i) => i % 6 === 2 && z > 12);
