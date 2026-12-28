"use client";

import { useRef, useState } from "react";
import { useWhileInView } from "@/components/paper/lit";
import { SwapLabel } from "@/components/swap-label";
import { Button } from "@/design-system";
import { clockText, INTERVAL_SECONDS } from "@/lib/strut-walk";
import { offsetFromSamples } from "@/lib/server-clock";

const PHONES = [
  { label: "On time", wrongBy: 0 },
  { label: "45 seconds fast", wrongBy: 45_000 },
  { label: "30 seconds slow", wrongBy: -30_000 },
];
/** The walk is already under way when you find it. */
const HEAD_START = 146_000;
const NOT_SYNCED = PHONES.map(() => 0);

/** Asks a pretend server for the time four times, with uneven delays like a real network. */
function measureOffset(wrongBy: number) {
  const samples = Array.from({ length: 4 }, () => {
    const out = 20 + Math.random() * 160;
    const back = 20 + Math.random() * 160;
    const sentAt = Date.now() + wrongBy;
    return { sentAt, receivedAt: sentAt + out + back, server: Date.now() + out };
  });
  return offsetFromSamples(samples) ?? 0;
}

function countdown(elapsed: number) {
  const seconds = (Math.max(0, elapsed) / 1000) % (INTERVAL_SECONDS * 2);
  const isSlow = seconds >= INTERVAL_SECONDS;
  return { isSlow, text: clockText(Math.ceil(INTERVAL_SECONDS * (isSlow ? 2 : 1) - seconds)) };
}

/** Three phones with clocks that disagree, fixed with the function Strut uses. */
export function PhoneSync() {
  const ref = useRef<HTMLDivElement>(null);
  const beganAt = useRef<number | null>(null);
  const [elapsed, setElapsed] = useState(HEAD_START);
  const [offsets, setOffsets] = useState(NOT_SYNCED);
  const isSynced = offsets !== NOT_SYNCED;
  const errors = PHONES.map(({ wrongBy }, i) => wrongBy + offsets[i]);
  const spread = Math.max(1, Math.round(Math.max(...errors) - Math.min(...errors)));

  useWhileInView(ref, () => {
    beganAt.current ??= Date.now() - HEAD_START;
    const began = beganAt.current;
    const interval = setInterval(() => {
      if (!document.hidden) setElapsed(Date.now() - began);
    }, 100);
    return () => clearInterval(interval);
  });

  return (
    <div ref={ref}>
      <ul className="phones">
        {PHONES.map(({ label }, i) => {
          const { isSlow, text } = countdown(elapsed + errors[i]);
          return (
            <li key={label} className="phone">
              <div className={`phone-screen ${isSlow ? "timer-slow" : ""}`}>
                {isSlow ? "Walk slow" : "Walk fast"}
                <b>{text}</b>
              </div>
              <p>{label}</p>
            </li>
          );
        })}
      </ul>
      <p className="phones-result" role="status">
        {isSynced ? `Fixed. They agree to within ${spread} milliseconds.` : "Each phone trusts its own clock."}
      </p>
      <div className="demo-controls">
        <Button onClick={() => setOffsets(isSynced ? NOT_SYNCED : PHONES.map(({ wrongBy }) => measureOffset(wrongBy)))}>
          <SwapLabel labels={["Sync the phones", "Break it again"]} current={isSynced ? "Break it again" : "Sync the phones"} />
        </Button>
      </div>
    </div>
  );
}
