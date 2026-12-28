"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Walker } from "@/components/paper/walker";
import { SwapLabel } from "@/components/swap-label";
import { Button } from "@/design-system";
import { addFrame, prefersReducedMotion } from "@/lib/paper/loop";
import { clockText, INTERVALS, INTERVAL_SECONDS, intervalAt, WALK_SECONDS } from "@/lib/strut-walk";

const DEMO_SPEED = 15;
const LABELS = ["Start", "Pause", "Start again"] as const;
/** The paper turns over halfway through, and the new side shows then. */
const TURN_HALFWAY_MS = 290;

type Walk = { seconds: number; isWalking: boolean; toggle: () => void };
const WalkContext = createContext<Walk | null>(null);

function useWalk() {
  const walk = useContext(WalkContext);
  if (!walk) throw new Error("StrutTimer and StrutWalker need a StrutWalk around them.");
  return walk;
}

/** One sped-up Strut walk, shared by the timer and the paper walker below it. */
export function StrutWalk({ children }: { children: ReactNode }) {
  const elapsed = useRef(0);
  const [seconds, setSeconds] = useState(0);
  const [isWalking, setIsWalking] = useState(false);

  useEffect(() => {
    if (!isWalking) return;
    return addFrame((passed) => {
      elapsed.current = Math.min(WALK_SECONDS, elapsed.current + passed * DEMO_SPEED);
      setSeconds(Math.floor(elapsed.current));
      if (elapsed.current < WALK_SECONDS) return true;
      setIsWalking(false);
      return false;
    });
  }, [isWalking]);

  const toggle = () => {
    if (elapsed.current >= WALK_SECONDS) {
      elapsed.current = 0;
      setSeconds(0);
    }
    setIsWalking((walking) => !walking);
  };

  return <WalkContext.Provider value={{ seconds, isWalking, toggle }}>{children}</WalkContext.Provider>;
}

export function StrutTimer() {
  const { seconds, isWalking, toggle } = useWalk();
  const interval = intervalAt(seconds);
  const [shownInterval, setShownInterval] = useState(0);
  const isSlow = shownInterval % 2 === 1;

  useEffect(() => {
    const timeout = setTimeout(() => setShownInterval(interval), prefersReducedMotion() ? 0 : TURN_HALFWAY_MS);
    return () => clearTimeout(timeout);
  }, [interval]);

  // Two names for the same turn, so it plays again at every switch.
  const turn = interval === 0 ? "" : interval % 2 ? "timer-turn-a" : "timer-turn-b";
  const label: (typeof LABELS)[number] = isWalking ? "Pause" : seconds >= WALK_SECONDS ? "Start again" : "Start";

  return (
    <div>
      <div className="timer">
        <div className="timer-under" />
        <div className={`timer-face ${isSlow ? "timer-slow" : ""} ${turn}`}>
          <p className="timer-pace">{isSlow ? "Walk slow" : "Walk fast"}</p>
          <p className="timer-clock">{clockText(INTERVAL_SECONDS * (interval + 1) - seconds)}</p>
          <div className="timer-bars" aria-hidden="true">
            {Array.from({ length: INTERVALS }, (_, i) => {
              const done = Math.max(0, Math.min(1, seconds / INTERVAL_SECONDS - i));
              return <i key={i} style={{ "--done": done.toFixed(3) } as CSSProperties} />;
            })}
          </div>
        </div>
      </div>
      <div className="demo-controls">
        <Button onClick={toggle}>
          <SwapLabel labels={LABELS} current={label} />
        </Button>
        <span>Sped up: 3 minutes take 12 seconds</span>
      </div>
    </div>
  );
}

/** Walks while the timer runs, at the pace it asks for. */
export function StrutWalker({ road, height }: { road: string; height: number }) {
  const { seconds, isWalking } = useWalk();
  const pace = isWalking ? (intervalAt(seconds) % 2 ? 40 : 95) : 0;
  return <Walker road={road} height={height} start={610} scale={1.15} coat="var(--accent)" pace={pace} />;
}
