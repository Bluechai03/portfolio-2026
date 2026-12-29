import type { CSSProperties } from "react";

const INK = "#1f0f2b";
const WALLS = "M-70 30V-92H70V30Z";
const BLUE = "#2f6db5";
const SKIN = "#e2ab84";
/** Long, down the back, with bangs swept to the side. */
const HAIR = "M4 -61C3 -68 -3 -71 -8 -69C-16 -68 -18 -60 -17 -52C-16 -46 -22 -40 -20 -32C-15 -29 -9 -31 -8 -36C-7 -43 -10 -48 -9 -55C-5 -56 -1 -59 0 -64C1 -62 2 -60 4 -61Z";
const STRIPES = 10;

/** Lines of code on the laptop as [y, width, color]. */
const CODE = [
  [-60, 11, "var(--coral)"],
  [-55.5, 7, "var(--leaf)"],
  [-51, 13, "var(--ground)"],
  [-46.5, 9, "var(--accent)"],
] as const;

/** One stripe of the awning, with a round end. */
const stripe = (i: number) => {
  const left = -78 + i * 15.6;
  const right = left + 15.6;
  return `M${left * 0.92} -98H${right * 0.92}L${right} -82A7.8 6 0 0 1 ${left} -82Z`;
};

/** A café with Anna working inside. Draw it before the ground in front of it, which hides the foot of its walls. */
export function Cafe({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g className="cafe" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="paper-shade" d={WALLS} />
      <circle className="lamp-glow" cx="14" cy="-52" r="88" fill="#ffd36b" />

      {/* A cup on the roof says what the place is. */}
      <path d="M-14 -119H12L8 -97H-10Z" fill="var(--paper)" />
      <path d="M11 -115C22 -116 21 -102 9 -103" fill="none" stroke="var(--paper)" strokeWidth="3.5" />
      <path d="M-12.6 -112H10.6L9.4 -105H-11.4Z" fill={BLUE} />
      <g fill="none" stroke="var(--paper)" strokeWidth="2.6" strokeLinecap="round">
        <path className="steam" d="M-6 -124C-10 -129 -2 -132 -6 -138" />
        <path className="steam steam-late" d="M4 -124C0 -129 8 -132 4 -138" />
      </g>

      <path className="cafe-walls" d={WALLS} fill="var(--teal)" />
      <path d="M-64 30V-73H-40V30Z" fill={INK} />
      <path d="M-61 -70H-43V-34H-61Z" fill="#ffdf9a" />
      <circle cx="-44" cy="-28" r="1.8" fill="var(--accent)" />

      {/* Inside */}
      <path d="M-34 -78H64V-24H-34Z" fill={INK} />
      <path d="M-31 -75H61V-27H-31Z" fill="#ffdf9a" />
      <path d="M34 -57H57V-55H34Z" fill="var(--brick)" />
      <path d="M36 -63H41V-57H36ZM44 -63H49V-57H44Z" fill="var(--leaf)" />
      <path d="M52 -65H55V-57H52Z" fill="var(--coral)" />
      <path d="M-20 -75V-68M46 -75V-71" stroke={INK} strokeWidth="1.2" />
      <path d="M-25 -64L-22 -69H-18L-15 -64ZM41 -67L44 -72H48L51 -67Z" fill="var(--fast)" />

      {/* Anna, the laptop and a French vanilla latte */}
      <path d="M-25 -44H-21V-27H-25Z" fill="var(--brick)" />
      <path d="M-20 -27C-21 -41 -18 -48 -9 -48C-2 -48 1 -43 1 -27Z" fill={BLUE} />
      <path d="M-10 -53H-3V-46C-5 -44 -8 -44 -10 -46Z" fill={SKIN} />
      <circle cx="-5" cy="-58" r="7.6" fill={SKIN} />
      <path d={HAIR} fill="#4a2a1b" />
      <path d="M11 -37L15 -64H34L30 -37Z" fill={INK} />
      <path d="M13.5 -39L17 -62H32L28.5 -39Z" fill="var(--paper)" />
      {CODE.map(([top, width, color], line) => (
        <rect key={top} className="code-line" x={17.5 - (top + 60) * 0.14} y={top} width={width} height="2.4" fill={color} style={{ "--line": line } as CSSProperties} />
      ))}
      <path className="typing-arm" d="M-9 -46L-3 -46L1 -39L12 -40V-36L-2 -35Z" fill="#4f8fd6" />
      <circle cx="13" cy="-38" r="2.4" fill={SKIN} />
      <path d="M40 -49H49L47.5 -37H41.5Z" fill="#d8a873" />
      <path d="M39.5 -51H49.5L49 -46H40Z" fill="#fffaf0" />
      <path d="M-4 -37H56V-34H-4ZM24 -34H28V-27H24Z" fill="var(--ground)" />

      {Array.from({ length: STRIPES }, (_, i) => (
        <path key={i} d={stripe(i)} fill={i % 2 ? "var(--paper)" : BLUE} />
      ))}
    </g>
  );
}
