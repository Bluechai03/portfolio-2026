"use client";

import { useRef, useState } from "react";
import { useWhileInView } from "@/components/paper/lit";
import { Button } from "@/design-system";
import { prefersReducedMotion } from "@/lib/paper/loop";

// The small paper drawings on top of each part of the current role.

const line = { fill: "none", stroke: "var(--ground)", strokeWidth: 2.5 } as const;

/** The outline on the left is the design. Hover over it and the finished page lands on top. */
export function ReleaseArt() {
  return (
    <svg viewBox="0 0 420 150" aria-hidden="true">
      <g {...line} strokeDasharray="7 6">
        <rect x="110" y="26" width="170" height="112" />
        <path d="M110 50H280M126 68H190V122H126ZM206 72H264M206 88H264M206 104H244" />
      </g>
      <g className="release-page">
        <g transform="translate(92 0)">
          <rect className="paper-shade" x="110" y="26" width="170" height="112" />
          <rect x="110" y="26" width="170" height="112" fill="var(--leaf)" />
          <rect x="110" y="26" width="170" height="24" fill="var(--ground)" />
          <rect x="126" y="66" width="64" height="56" fill="var(--accent)" />
          <path d="M126 122L150 88L166 106L176 96L190 122Z" fill="var(--coral)" />
          <path d="M206 72H264M206 88H264" stroke="var(--paper)" strokeWidth="7" />
          <rect x="206" y="104" width="42" height="18" fill="var(--coral)" />
        </g>
      </g>
    </svg>
  );
}

const TRAYS = [
  { color: "var(--ground)", line: "var(--paper)" },
  { color: "var(--teal)", line: "var(--paper)" },
  { color: "var(--paper)", line: "var(--ground)" },
];

export function ServerArt() {
  return (
    <svg viewBox="0 0 420 150" aria-hidden="true">
      {TRAYS.map((tray, i) => (
        <g key={tray.color} transform={`translate(${100 + i * 12} ${20 + i * 42})`}>
          <rect className="paper-shade" width="200" height="34" />
          <rect width="200" height="34" fill={tray.color} />
          <circle cx="22" cy="17" r="6" fill="var(--accent)" />
          <path d={`M44 17H${150 - i * 22}`} stroke={tray.line} strokeWidth="6" />
        </g>
      ))}
    </svg>
  );
}

const PAGES = [
  { color: "var(--teal)", line: "var(--paper)" },
  { color: "var(--coral)", line: "var(--ground)" },
  { color: "var(--paper)", line: "var(--ground)" },
];

export function PagesArt() {
  return (
    <svg viewBox="0 0 280 172" aria-hidden="true">
      {PAGES.map((page, i) => (
        <g key={page.color} transform={`translate(${50 + i * 46} ${18 + i * 12}) rotate(${i * 5 - 6})`}>
          <rect className="paper-shade" width="92" height="104" />
          <rect width="92" height="104" fill={page.color} />
          <path d="M12 18H64M12 34H80M12 46H72" stroke={page.line} strokeWidth="5" />
          {i === 2 && <path d="M14 92V72H26V92ZM34 92V62H46V92ZM54 92V78H66V92Z" fill="var(--teal)" />}
        </g>
      ))}
    </svg>
  );
}

const BARS = [0.5, 0.8, 0.35, 0.65, 0.9, 0.45, 0.7];
const BAR_COLORS = ["var(--coral)", "var(--ground)", "var(--accent)", "var(--teal)"];

/** Bars that get new values while they are on the screen, like the live grids they stand for. */
export function LiveArt() {
  const ref = useRef<HTMLDivElement>(null);
  const [bars, setBars] = useState(BARS);

  useWhileInView(ref, () => {
    if (prefersReducedMotion()) return () => {};
    const interval = setInterval(() => {
      if (!document.hidden) setBars(BARS.map(() => 0.25 + Math.random() * 0.75));
    }, 1500);
    return () => clearInterval(interval);
  });

  return (
    <div ref={ref}>
      <svg viewBox="0 0 280 150" aria-hidden="true">
        <g className="live-bars">
          {bars.map((height, i) => (
            <rect
              key={i}
              x={20 + i * 36}
              y="16"
              width="26"
              height="124"
              fill={BAR_COLORS[i % BAR_COLORS.length]}
              style={{ transform: `scaleY(${height.toFixed(2)})` }}
            />
          ))}
        </g>
        <path d="M14 141H266" stroke="var(--ground)" strokeWidth="4" />
      </svg>
    </div>
  );
}

export function PlaneArt() {
  const planeRef = useRef<SVGGElement>(null);
  const flightRef = useRef<Animation | null>(null);

  const throwPlane = () => {
    if (prefersReducedMotion() || flightRef.current?.playState === "running") return;
    const width = window.innerWidth;
    // Pulls back, flies off the right side, and comes home from the left.
    flightRef.current = planeRef.current!.animate(
      [
        { transform: "none" },
        { transform: "translate(-26px, 12px) rotate(-6deg)", offset: 0.1 },
        { transform: `translate(${width * 0.3}px, -190px) rotate(-14deg)`, offset: 0.4 },
        { transform: `translate(${width}px, -60px) rotate(22deg)`, offset: 0.62 },
        { transform: `translate(${-width}px, -260px) rotate(8deg)`, offset: 0.621 },
        { transform: "translate(-60px, -50px) rotate(16deg)", offset: 0.92 },
        { transform: "none" },
      ],
      { duration: 3600, easing: "ease-in-out" },
    );
  };

  return (
    <>
      <svg viewBox="0 0 280 150" aria-hidden="true">
        <path d="M20 130C60 90 90 134 120 106" {...line} strokeDasharray="2 9" strokeLinecap="round" />
        <g ref={planeRef} className="plane">
          <path className="paper-shade" d="M126 92L246 30L188 124L172 96Z" />
          <path d="M126 92L246 30L172 96Z" fill="var(--coral)" />
          <path d="M172 96L246 30L188 124Z" fill="var(--accent)" />
          <path d="M172 96L246 30L176 114Z" fill="#a83d3d" />
        </g>
      </svg>
      <Button variant="dark" onClick={throwPlane} className="plane-button">Throw the plane</Button>
    </>
  );
}
