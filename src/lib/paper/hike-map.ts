import { contours } from "@/lib/paper/contours";
import { createHikers, drawHiker, fallPath, HIKERS } from "@/lib/paper/hikers";
import { sideOf } from "@/lib/paper/light";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { sun } from "@/lib/paper/sun";

const SHEETS = 10;
const STEP = 2.5;
/** How tall a hiker is, in blocks. Much too tall for this mountain, or nobody would see them. */
const HIKER_SIZE = 4.4;
const CUT_EDGE = "#fff3da";
// Early Boots colors, from low to high ground.
const SCALE = [
  [74, 29, 154],
  [160, 36, 164],
  [242, 75, 104],
  [255, 134, 56],
  [255, 216, 94],
];

const INKS = Array.from({ length: SHEETS }, (_, sheet) => {
  const place = (sheet / (SHEETS - 1)) * 3.75;
  const low = Math.min(SCALE.length - 2, Math.floor(place));
  return `rgb(${SCALE[low].map((from, i) => Math.round(from + (SCALE[low + 1][i] - from) * (place - low))).join(" ")})`;
});

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const rise = (x: number) => 1 - (1 - x) ** 3;
/** Falls, lands at 0.7, and bounces a tiny bit. */
const drop = (x: number) => {
  if (x < 0.7) return (x / 0.7) ** 2;
  const bounce = (x - 0.7) / 0.3;
  return 1 - 0.28 * bounce * (1 - bounce);
};
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Draws a map from letters (A is the lowest, a small letter is on the route) as sheets of paper on a canvas. */
export function createHikeMap(canvas: HTMLCanvasElement, blocks: readonly string[]) {
  const heights = blocks.map((row) => [...row].map((letter) => letter.toUpperCase().charCodeAt(0) - 65));
  const rows = heights.length;
  const columns = heights[0].length;
  const layers = Array.from({ length: SHEETS }, (_, sheet) => contours(heights, Math.max(0.4, sheet * STEP)));
  const route = blocks.flatMap((row, y) =>
    [...row].flatMap((letter, x) =>
      letter === letter.toUpperCase() ? [] : [{ x, y, sheet: Math.min(SHEETS - 1, Math.floor(heights[y][x] / STEP)) }],
    ),
  );

  const hikers = createHikers();
  const sheetAt = ({ x, y }: { x: number; y: number }) => Math.min(SHEETS - 1, Math.floor(heights[y][x] / STEP));

  let width = 0;
  let height = 0;
  let angle = -0.62;
  let spin = 0;
  let heldAt: number | null = null;
  let inView = false;
  let lifts: number[] = Array(SHEETS).fill(0);
  let turning: { from: number; elapsed: number } | null = null;
  let lifting: { from: number[]; up: boolean; elapsed: number } | null = null;

  const heightOf = (sheet: number) => sheet * (0.72 + lifts[sheet] * 1.05);

  function draw() {
    const context = canvas.getContext("2d");
    if (!context || !width || !inView) return;
    // Lifted sheets need more room, so the map gets a little smaller.
    const spread = lifts[SHEETS - 1];
    const unit = (width / 46) * (1 - spread * 0.13);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const shadow = 1.15 * sideOf(sun.now());

    const project = (x: number, y: number, sheet: number, dx = 0, dy = 0) => {
      const a = x - (columns - 1) / 2;
      const b = y - (rows - 1) / 2;
      return [
        width / 2 + (a * cos - b * sin) * unit + dx,
        height * (0.57 + spread * 0.12) + (a * sin + b * cos) * unit * 0.62 - heightOf(sheet) * unit + dy,
      ] as const;
    };
    const trace = (sheet: number, z: number, dx = 0, dy = 0) => {
      context.beginPath();
      for (const loop of layers[sheet]) {
        loop.forEach(([x, y], i) => {
          const [px, py] = project(x, y, z, dx, dy);
          if (i) context.lineTo(px, py);
          else context.moveTo(px, py);
        });
        context.closePath();
      }
    };
    const fill = (color: string) => {
      context.fillStyle = color;
      context.fill("evenodd");
    };

    context.clearRect(0, 0, width, height);
    for (let sheet = 0; sheet < SHEETS; sheet++) {
      // The space under a sheet decides how far its shadow falls, and the shadow stays on the sheet below.
      const gap = sheet ? heightOf(sheet) - heightOf(sheet - 1) : 0.72;
      context.save();
      if (sheet) {
        trace(sheet - 1, sheet - 1);
        context.clip("evenodd");
      }
      trace(sheet, sheet, shadow * unit * (0.5 + gap * 0.45), unit * (0.2 + gap * 1.3));
      fill(sheet ? "#2a103855" : "#2a103840");
      context.restore();
      trace(sheet, sheet, 0, unit * 0.24);
      fill(CUT_EDGE);
      trace(sheet, sheet);
      fill(INKS[sheet]);
      context.fillStyle = "#fff";
      for (const step of route) {
        if (step.sheet !== sheet) continue;
        const [x, y] = project(step.x, step.y, sheet);
        context.beginPath();
        context.ellipse(x, y, unit * 0.36, unit * 0.25, 0, 0, 7);
        context.fill();
      }
    }

    // The hikers come last, so the mountain never hides them. The ones at the back are drawn first.
    HIKERS.map((hiker, i) => {
      const { fall, jump, isSurprised } = hikers.pose(i);
      const { across, down, turn } = fallPath(fall);
      const [spotX, spotY] = project(hiker.x, hiker.y, sheetAt(hiker));
      const [landX, landY] = hiker.land ? [hiker.land[0] * width, hiker.land[1] * height] : [spotX, spotY];
      return {
        hiker,
        x: spotX + (landX - spotX) * across,
        y: spotY + (landY - spotY) * down,
        jump,
        turn: landX < spotX ? -turn : turn,
        isStanding: fall === 0 || fall === 1,
        isSurprised,
      };
    })
      .sort((a, b) => a.y - b.y)
      .forEach(({ hiker, x, y, jump, turn, isStanding, isSurprised }) => {
        if (isStanding) {
          context.fillStyle = "#2a103866";
          context.beginPath();
          context.ellipse(x + shadow * unit * 0.7, y, unit * 1.5, unit * 0.5, 0, 0, 7);
          context.fill();
        }
        drawHiker(context, hiker, { x, y: y - jump * unit, size: HIKER_SIZE * unit, turn, isSurprised });
      });
  }

  function move(seconds: number) {
    let moving = false;
    if (heldAt === null && Math.abs(spin) > 0.0004) {
      spin *= Math.exp(-4 * seconds);
      angle += spin;
      moving = true;
    }
    if (turning) {
      turning.elapsed += seconds;
      const done = clamp(turning.elapsed / 0.9);
      angle = turning.from + smooth(done) * (Math.PI / 4);
      if (done === 1) turning = null;
      moving = true;
    }
    if (lifting) {
      // Lifting starts from the top sheet. Going back, each sheet drops onto the one below it.
      const { from, up } = lifting;
      lifting.elapsed += seconds;
      const elapsed = lifting.elapsed;
      const progress = from.map((_, sheet) =>
        up ? clamp((elapsed - 0.045 * (SHEETS - 1 - sheet)) / 0.62) : clamp((elapsed - 0.095 * sheet) / 0.52),
      );
      lifts = from.map((start, sheet) => start + (Number(up) - start) * (up ? rise : drop)(progress[sheet]));
      if (progress.every((value) => value === 1)) lifting = null;
      moving = true;
    }
    moving = hikers.move(seconds) || moving;
    if (moving) draw();
    return moving;
  }

  const onDown = (event: PointerEvent) => {
    heldAt = event.clientX;
    spin = 0;
    canvas.setPointerCapture(event.pointerId);
  };
  const onMove = (event: PointerEvent) => {
    if (heldAt === null) return;
    spin = -(event.clientX - heldAt) * 0.009;
    heldAt = event.clientX;
    angle += spin;
    draw();
  };
  const onUp = () => {
    heldAt = null;
    if (prefersReducedMotion()) spin = 0;
    wake();
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  const resize = new ResizeObserver(() => {
    const density = Math.min(2, devicePixelRatio);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * density;
    canvas.height = height * density;
    canvas.getContext("2d")?.setTransform(density, 0, 0, density, 0, 0);
    draw();
  });
  resize.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    draw();
  }, { rootMargin: "120px" });
  view.observe(canvas);
  const removeFrame = addFrame(move);
  const unsubscribe = sun.subscribe(draw);

  return {
    turn() {
      if (prefersReducedMotion()) {
        angle += Math.PI / 4;
        draw();
        return;
      }
      turning = { from: angle, elapsed: 0 };
      wake();
    },
    lift(up: boolean) {
      if (prefersReducedMotion()) {
        lifts = Array(SHEETS).fill(Number(up));
        hikers.reactStill(up);
        draw();
        return;
      }
      lifting = { from: [...lifts], up, elapsed: 0 };
      hikers.react(up);
      wake();
    },
    destroy() {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      resize.disconnect();
      view.disconnect();
      removeFrame();
      unsubscribe();
    },
  };
}
