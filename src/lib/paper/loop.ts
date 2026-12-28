// Everything that moves on the page shares one animation loop, and the loop sleeps when nothing moves.

/** Moves something forward by `seconds`. Returns true while it still has somewhere to go. */
export type Frame = (seconds: number) => boolean;

const frames = new Set<Frame>();
let request = 0;
let last = 0;

function tick(now: number) {
  const seconds = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  let moving = false;
  for (const frame of frames) moving = frame(seconds) || moving;
  request = moving && !document.hidden ? requestAnimationFrame(tick) : 0;
}

/** Starts the loop if it is asleep. */
export function wake() {
  if (request || document.hidden) return;
  last = performance.now();
  request = requestAnimationFrame(tick);
}

/** Adds a frame to the loop. Returns the function that takes it out again. */
export function addFrame(frame: Frame) {
  if (frames.size === 0) document.addEventListener("visibilitychange", wake);
  frames.add(frame);
  wake();
  return () => {
    frames.delete(frame);
    if (frames.size === 0) document.removeEventListener("visibilitychange", wake);
  };
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
