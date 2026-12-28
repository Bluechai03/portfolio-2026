import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { NIGHTFALL } from "@/lib/paper/light";

// There is one sun for the whole site. The hero, the slider and every shadow follow it.

export const FIRST_GOAL = 0.66;

const clamp = (value: number) => Math.max(0, Math.min(1, value));

let now = 0.02;
let night = 0;
let goal = FIRST_GOAL;
let glide = 2.2;
let removeFrame: (() => void) | null = null;
const listeners = new Set<() => void>();

function move(seconds: number) {
  const nightGoal = goal > NIGHTFALL ? 1 : 0;
  if (now === goal && night === nightGoal) return false;
  if (prefersReducedMotion()) {
    now = goal;
    night = nightGoal;
  } else {
    now += (goal - now) * (1 - Math.exp(-glide * seconds));
    night += (nightGoal - night) * (1 - Math.exp(-7 * seconds));
    if (Math.abs(goal - now) < 0.0008) now = goal;
    if (Math.abs(nightGoal - night) < 0.005) night = nightGoal;
  }
  listeners.forEach((listener) => listener());
  return true;
}

export const sun = {
  /** Where the sun is, from 0 to 1. */
  now: () => now,
  /** How dark it is, from 0 to 1. */
  night: () => night,
  /** Where the sun is going. */
  goal: () => goal,
  /** Sends the sun somewhere. A higher speed follows a hand more closely. */
  aim(place: number, speed: number) {
    goal = clamp(place);
    glide = speed;
    listeners.forEach((listener) => listener());
    wake();
  },
  /** Runs the listener each time the sun moves. */
  subscribe(listener: () => void) {
    listeners.add(listener);
    removeFrame ??= addFrame(move);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        removeFrame?.();
        removeFrame = null;
      }
    };
  },
};
