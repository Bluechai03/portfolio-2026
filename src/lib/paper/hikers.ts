// The block people from Early Boots, on the paper map. When the sheets lift, the guide holds on and the rest fall off.

const OUTLINE = "#22093a";
const SHOES = "#7a4a2a";

type Hiker = {
  /** Where they stand on the route, in blocks. */
  x: number;
  y: number;
  /** Where they land, as a part of the map's width and height. The guide never falls. */
  land?: readonly [x: number, y: number];
  hat: string;
  shirt: string;
  bag: string;
  trousers: string;
  skin: string;
};

/** The guide is first and the group follows. The clothes are the ones they wear in Early Boots. */
export const HIKERS: readonly Hiker[] = [
  { x: 21, y: 14, hat: "#ffdc2e", shirt: "#3ea84a", bag: "#ff8a2a", trousers: "#2b4fd6", skin: "#a9683f" },
  { x: 18, y: 14, land: [0.93, 0.96], hat: "#ffffff", shirt: "#00a7a0", bag: "#ff8a3c", trousers: "#2c3a66", skin: "#6f4527" },
  { x: 14, y: 16, land: [0.06, 0.96], hat: "#ff8ac4", shirt: "#2b8cff", bag: "#ffffff", trousers: "#2c3a66", skin: "#e0ac7c" },
  { x: 11, y: 18, land: [0.15, 0.98], hat: "#ffdc2e", shirt: "#ff3b30", bag: "#2b8cff", trousers: "#2c3a66", skin: "#c98d5e" },
];

const JUMP_SECONDS = 0.4;
const END_SECONDS = 1.8;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Keeps track of who is standing, jumping and falling. */
export function createHikers() {
  let isLifted = false;
  let elapsed = END_SECONDS;
  /** How far each hiker has fallen: 0 on the map, 1 on the ground. */
  let falls = HIKERS.map(() => 0);
  let from = falls;

  const react = (lifted: boolean) => {
    isLifted = lifted;
    from = [...falls];
    elapsed = 0;
  };

  return {
    /** The sheets went up or down. */
    react,
    /** The same without any movement: they are surprised, but nobody falls. */
    reactStill(lifted: boolean) {
      react(lifted);
      elapsed = END_SECONDS;
    },
    /** Moves them forward. Returns true while someone is still moving. */
    move(seconds: number) {
      if (elapsed >= END_SECONDS) return false;
      elapsed = Math.min(END_SECONDS, elapsed + seconds);
      falls = HIKERS.map(({ land }, i) => {
        if (!land) return 0;
        const wait = isLifted ? JUMP_SECONDS + 0.16 * (i - 1) : 0.45 + 0.12 * i;
        const done = clamp((elapsed - wait) / 0.95);
        return from[i] + (Number(isLifted) - from[i]) * done;
      });
      return true;
    },
    pose(i: number) {
      const fall = falls[i];
      const jump = isLifted && fall === 0 ? Math.sin(Math.PI * clamp(elapsed / JUMP_SECONDS)) * 1.8 : 0;
      return { fall, jump, isSurprised: isLifted && fall < 1 };
    },
  };
}

/** Where a hiker is between the map and the ground, and how far they have turned over. */
export function fallPath(fall: number) {
  if (fall < 0.8) {
    const k = fall / 0.8;
    return { across: k * 0.92, down: k * k, turn: k * Math.PI * 2 };
  }
  const bounce = (fall - 0.8) / 0.2;
  return { across: 0.92 + bounce * 0.08, down: 1 - 0.2 * bounce * (1 - bounce), turn: 0 };
}

/** Draws one hiker from the back. `x` and `y` are at their feet, and `size` is their height. */
export function drawHiker(
  context: CanvasRenderingContext2D,
  { hat, shirt, bag, trousers, skin }: Hiker,
  { x, y, size, turn, isSurprised }: { x: number; y: number; size: number; turn: number; isSurprised: boolean },
) {
  const part = (color: string, points: readonly (readonly [number, number])[]) => {
    context.beginPath();
    points.forEach(([px, py]) => context.lineTo(px, py));
    context.closePath();
    context.fillStyle = color;
    context.fill();
    context.stroke();
  };
  const box = (color: string, left: number, top: number, width: number, height: number) =>
    part(color, [[left, top], [left + width, top], [left + width, top + height], [left, top + height]]);

  context.save();
  context.translate(x, y - size / 2);
  context.rotate(turn);
  // The drawing is 80 wide and 128 tall.
  context.scale(size / 128, size / 128);
  context.translate(-40, -64);
  context.strokeStyle = OUTLINE;
  context.lineWidth = 5;
  context.lineJoin = "round";
  if (isSurprised) {
    // Both arms go up.
    part(shirt, [[20, 60], [4, 22], [-8, 27], [10, 68]]);
    part(shirt, [[60, 60], [76, 22], [88, 27], [70, 68]]);
  }
  box(bag, 8, 46, 64, 40);
  box(trousers, 22, 84, 16, 30);
  box(trousers, 42, 84, 16, 30);
  box(SHOES, 18, 110, 22, 16);
  box(SHOES, 40, 110, 22, 16);
  box(shirt, 18, 44, 44, 44);
  box(skin, 22, 12, 36, 34);
  part(hat, [[12, 22], [68, 22], [68, 16], [58, 16], [58, 2], [22, 2], [22, 16], [12, 16]]);
  if (isSurprised) {
    box("#ffffff", 31, -66, 18, 34);
    box("#ffffff", 31, -26, 18, 14);
  }
  context.restore();
}
