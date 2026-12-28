// A Strut walk: 3 minutes fast and 3 minutes slow, five times.
export const INTERVAL_SECONDS = 180;
export const INTERVALS = 10;
export const WALK_SECONDS = INTERVAL_SECONDS * INTERVALS;

/** Which interval a moment is in, from 0. Even ones are fast. */
export const intervalAt = (seconds: number) => Math.min(INTERVALS - 1, Math.floor(seconds / INTERVAL_SECONDS));

export const clockText = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
