export type Point = readonly [x: number, y: number];
export type Loop = readonly Point[];

type Side = "top" | "right" | "bottom" | "left";

// Which sides of a square the outline crosses, for each mix of corners inside the shape.
// The key adds up 8 (top left), 4 (top right), 2 (bottom right) and 1 (bottom left).
const CROSSINGS: Record<number, readonly (readonly [Side, Side])[]> = {
  1: [["left", "bottom"]],
  2: [["bottom", "right"]],
  3: [["left", "right"]],
  4: [["right", "top"]],
  5: [["left", "top"], ["right", "bottom"]],
  6: [["bottom", "top"]],
  7: [["left", "top"]],
  8: [["top", "left"]],
  9: [["top", "bottom"]],
  10: [["top", "right"], ["bottom", "left"]],
  11: [["top", "right"]],
  12: [["right", "left"]],
  13: [["right", "bottom"]],
  14: [["bottom", "left"]],
};

/** Cuts each corner of a loop once, so the outline looks cut with scissors and not with a ruler. */
const soften = (loop: Loop): Loop =>
  loop.flatMap(([x, y], i) => {
    const [nextX, nextY] = loop[(i + 1) % loop.length];
    return [
      [x * 0.75 + nextX * 0.25, y * 0.75 + nextY * 0.25],
      [x * 0.25 + nextX * 0.75, y * 0.25 + nextY * 0.75],
    ] as const;
  });

/** The outlines around everything at or above a height (marching squares). Tiny scraps are left out. */
export function contours(heights: readonly (readonly number[])[], level: number): Loop[] {
  const rows = heights.length;
  const columns = heights[0].length;
  const edge = level - 0.5;
  // Outside the map is always below the level, so every outline closes.
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= columns || y >= rows ? level - 1.001 : heights[y][x]);
  const points = new Map<string, Point>();
  const next = new Map<string, string>();

  const cross = (x1: number, y1: number, x2: number, y2: number) => {
    const from = at(x1, y1);
    const place = Math.min(0.98, Math.max(0.02, (edge - from) / (at(x2, y2) - from)));
    const id = `${x1},${y1},${x2},${y2}`;
    points.set(id, [x1 + (x2 - x1) * place, y1 + (y2 - y1) * place]);
    return id;
  };

  for (let y = -1; y < rows; y++) {
    for (let x = -1; x < columns; x++) {
      const inside = (dx: number, dy: number) => at(x + dx, y + dy) >= edge;
      const corners = Number(inside(0, 0)) * 8 + Number(inside(1, 0)) * 4 + Number(inside(1, 1)) * 2 + Number(inside(0, 1));
      const sides: Record<Side, () => string> = {
        top: () => cross(x, y, x + 1, y),
        right: () => cross(x + 1, y, x + 1, y + 1),
        bottom: () => cross(x, y + 1, x + 1, y + 1),
        left: () => cross(x, y, x, y + 1),
      };
      for (const [from, to] of CROSSINGS[corners] ?? []) next.set(sides[from](), sides[to]());
    }
  }

  const loops: Loop[] = [];
  while (next.size > 0) {
    const loop: Point[] = [];
    let key = next.keys().next().value;
    while (key !== undefined && next.has(key)) {
      loop.push(points.get(key)!);
      const following = next.get(key);
      next.delete(key);
      key = following;
    }
    if (loop.length >= 7) loops.push(soften(loop));
  }
  return loops;
}
