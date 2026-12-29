// The shapes of the hero scene, on a drawing 1440 wide. The page and its preview image both use them.

export const SCENE_HEIGHT = 590;
export const MOUNTAINS =
  "M0 372L70 330L128 352L214 292L290 344L352 318L450 372L548 286L610 322L700 226L764 284L812 252L910 330L1002 238L1062 286L1150 188L1236 270L1296 232L1384 296L1440 262";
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
export const DUNES = "M0 452C150 408 262 398 420 432S700 488 868 420S1180 340 1440 424";
export const OASIS = "M0 520C150 540 300 468 500 498S860 560 1040 508S1300 470 1440 506";
export const FRONT = "M0 562C240 590 430 552 640 566S1100 596 1440 552";

/** Two roads that follow the ground: `y` is how far the middle of the road lies below the edge of its sheet. */
export const ROADS = {
  dunes: { path: DUNES, y: 34, width: 27 },
  oasis: { path: OASIS, y: 27, width: 34 },
} as const;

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
