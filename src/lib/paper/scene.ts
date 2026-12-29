// The shapes of the hero scene, on a drawing 1440 wide. The page and its preview image both use them.

export const SCENE_HEIGHT = 590;
export const MOUNTAINS =
  "M0 344L70 322L128 352L214 292L290 344L352 318L450 334L548 286L610 322L700 226L764 284L812 252L910 330L1002 238L1062 286L1150 188L1236 270L1296 232L1384 296L1440 262";
export const LEFT_FACETS = [
  "700,226 610,322 548,286 588,520 690,520",
  "1150,188 1062,286 1002,238 1040,520 1130,520",
  "214,292 128,352 160,520 210,520",
  "1002,238 910,330 940,520 1000,520",
];
export const RIGHT_FACETS = [
  "700,226 764,284 812,252 800,520 722,520",
  "1150,188 1236,270 1296,232 1290,520 1176,520",
  "214,292 290,344 270,520 220,520",
  "548,286 610,322 620,520 556,520",
];
// Dubai is flat, so the ground hardly moves. The bridges do the climbing.
export const DUNES = "M0 356C180 348 330 350 520 357S880 361 1060 353S1320 349 1440 356";
export const OASIS = "M0 489C260 485 520 492 760 488S1220 485 1440 489";
export const FRONT = "M0 579C240 583 430 576 640 579S1100 584 1440 577";

/** The road on the ground, as wide as the scene. */
export const HIGHWAY = { path: "M0 540H1440", width: 60 };

export type Bridge = {
  /** Where the deck is level, from left to right. It climbs or drops smoothly between two points. */
  points: readonly (readonly [x: number, y: number])[];
  width: number;
  /** Where the columns stand, and the ground they stand on. */
  columns: readonly number[];
  ground: number;
};

/** From far to near. The ramp climbs from the edge of the road. */
export const BRIDGES = {
  top: {
    points: [[-90, 396], [40, 396], [420, 318], [1530, 318]],
    width: 17,
    columns: [240, 350, 460, 570, 680, 790, 900, 1010, 1120, 1230, 1340],
    ground: 392,
  },
  ramp: {
    points: [[-90, 366], [60, 366], [680, 515], [1530, 515]],
    width: 20,
    columns: [0, 140, 280, 400],
    ground: 506,
  },
} as const satisfies Record<string, Bridge>;

/**
 * The interchange people in Dubai call a butterfly: two roads that cross, and a loop in each corner. It lies on the
 * ground, so it is drawn from above around its middle, and `flat` presses it down to how it looks from the side.
 */
export const BUTTERFLY = { x: 724, y: 425, flat: 0.36, gap: 12 } as const;

/** The four loops, each a quarter turn from the last. They leave one road, turn right all the way around and join the other. */
const LOOP_POINTS = (() => {
  const [start, middle, radius] = [26, 112, 70];
  const { gap } = BUTTERFLY;
  const near = middle - radius;
  const first = [[start, gap], [start + 40, gap], [middle - 40, near], [middle, near], [near, middle], [near, middle - 40], [gap, start + 40], [gap, start]];
  const turned = (turns: number) =>
    first.map((point) => {
      let [x, y] = point;
      for (let i = 0; i < turns; i++) [x, y] = [y, -x];
      return `${x} ${y}`;
    });
  return [0, 1, 2, 3].map((turns) => ({ points: turned(turns), radius }));
})();

const loopPath = ({ points: [a, b, c, d, e, f, g, h], radius }: (typeof LOOP_POINTS)[number]) =>
  `${a}C${b} ${c} ${d}A${radius} ${radius} 0 1 1 ${e}C${f} ${g} ${h}`;

/** Each loop by itself, for the grass inside it. */
export const WINGS = LOOP_POINTS.map((loop) => `M${loopPath(loop)}Z`);

/** One way around all four loops, on the right side of both roads. The last loop joins the first. */
export const BUTTERFLY_ROUTE = `M${LOOP_POINTS.map(loopPath).join("L")}Z`;

/** How high a bridge is at any x. */
export function bridgeHeight(points: Bridge["points"], x: number) {
  const next = Math.min(points.length - 1, Math.max(1, points.findIndex((point) => point[0] >= x)));
  const [[fromX, fromY], [toX, toY]] = [points[next - 1], points[next]];
  const t = Math.min(1, Math.max(0, (x - fromX) / (toX - fromX)));
  return fromY + (toY - fromY) * t * t * (3 - 2 * t);
}

/** The same line as a path. With the handles at one and two thirds, the curve matches `bridgeHeight`. */
export const bridgePath = (points: Bridge["points"]) =>
  points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`;
      const [fromX, fromY] = points[i - 1];
      const third = (x - fromX) / 3;
      return `C${fromX + third} ${fromY} ${x - third} ${y} ${x} ${y}`;
    })
    .join("");

const TOWERS = [
  [560, 264, 34], [600, 240, 26], [632, 274, 40], [760, 244, 30], [796, 212, 24], [826, 250, 36], [930, 228, 30],
  [966, 260, 42], [1090, 244, 34], [1200, 234, 28], [1236, 194, 26], [1268, 248, 40], [1330, 220, 30], [1366, 254, 46],
] as const;
const BURJ_KHALIFA = "M844 420V252H852V204H859V156H865V104H870V62L877 6L884 62V88H889V136H895V184H902V232H910V420Z";
const BURJ_AL_ARAB = "M1020 420V218C1064 246 1078 320 1078 420ZM1016 420V196H1022V420Z";
export const CITY = TOWERS.map(([x, y, width]) => `M${x} 420V${y}H${x + width}V420Z`).join("") + BURJ_KHALIFA + BURJ_AL_ARAB;

export const WINDOWS =
  TOWERS.map(([x, y, width], tower) =>
    Array.from({ length: 6 }, (_, i) =>
      (tower * 5 + i * 3) % 4 ? `M${x + 6 + (i % 2) * (width / 2 - 2)} ${y + 12 + (i >> 1) * 17}h5v8h-5z` : "",
    ).join(""),
  ).join("") + Array.from({ length: 9 }, (_, i) => `M${876 + (i % 2) * 9} ${96 + i * 20}h5v9h-5z`).join("");

/** Scattered the same way on every visit. None are behind the words. */
export const STARS = (() => {
  const stars: { x: number; y: number; r: number }[] = [];
  let seed = 7;
  for (let i = 0; i < 60; i++) {
    seed = (seed * 73 + 41) % 1009;
    const spread = ((seed * 57 + i * 131) % 997) / 997;
    const x = Math.round((seed / 1009) * 1440);
    const y = Math.round(x < 850 ? 255 + spread * 70 : -215 + spread * 460);
    if (x < 1150 || y < -80 || y > 160) stars.push({ x, y, r: 1.8 + (i % 4) });
  }
  return stars;
})();

// These stand at 0,0 and grow upward, so the shadow can be the same shape turned over.
export const STANDING = {
  palm: [
    "M-5 0C-3 -40 -10 -70 4 -112L13 -110C4 -70 6 -38 8 0Z",
    "M8 -112C-18 -146 -50 -138 -62 -108C-40 -122 -16 -122 8 -112ZM8 -112C-16 -124 -46 -112 -48 -80C-32 -100 -10 -108 8 -112ZM8 -112C-2 -150 24 -168 52 -158C30 -150 14 -136 8 -112ZM8 -112C30 -140 62 -128 70 -98C50 -114 28 -118 8 -112ZM8 -112C30 -116 50 -98 48 -72C38 -94 24 -106 8 -112Z",
  ],
  tent: ["M-58 0L-4 -62L2 -68L6 -62L60 0Z"],
} as const;
