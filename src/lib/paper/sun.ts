import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { sunNow } from "@/lib/paper/daylight";
import { NIGHTFALL } from "@/lib/paper/light";

// There is one sun for the whole site. The hero, the slider and every shadow follow it.

/** For the server, which doesn't know what time it is for the visitor. */
export const FIRST_GOAL = 0.66;

const clamp = (value: number) => Math.max(0, Math.min(1, value));

// The first paint already has the light for this moment (first-light.ts), so the sun starts there too.
let now = typeof window === "undefined" ? FIRST_GOAL : sunNow();
let night = now > NIGHTFALL ? 1 : 0;
let goal = now;
let glide = 2.2;
/** Once someone moves the sun it is theirs, and the clock leaves it alone. */
let isMoved = false;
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

function head(place: number, speed: number) {
  goal = clamp(place);
  glide = speed;
  listeners.forEach((listener) => listener());
  wake();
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
    isMoved = true;
    head(place, speed);
  },
  /** Keeps the sun where it is for the visitor, until they move it. */
  followClock() {
    const update = () => {
      if (!isMoved && !document.hidden) head(sunNow(), 2.2);
    };
    update();
    const interval = setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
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
