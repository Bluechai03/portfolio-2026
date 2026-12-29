import type { CSSProperties } from "react";

const SCREEN = "M-32 -96H46V-50H-32Z";
const PERSON = "M-29 -24C-31 -50 -26 -56 -14 -56C-2 -56 3 -50 1 -24Z";

/** Lines of code as [x, y, width, color]. */
const CODE = [
  [-24, -89, 26, "var(--coral)"],
  [6, -82, 30, "var(--leaf)"],
  [6, -75, 20, "var(--accent)"],
  [6, -68, 32, "var(--ground)"],
  [6, -61, 16, "var(--leaf)"],
] as const;

/** Someone building at a desk on the dune, seen from behind so the code on the screen shows. */
export function Coder({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g className="coder" transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="cast">
        <path d={SCREEN} />
        <path d="M-52 -42H58V-36H54V0H49V-36H-43V0H-48V-36H-52Z" />
      </g>
      <circle className="screen-glow" cx="7" cy="-73" r="62" fill="#ffd36b" />
      <path d="M2 -52H12V-41H2Z" fill="#1f0f2b" />
      <path d={SCREEN} fill="#1f0f2b" />
      <path d="M-29 -93H43V-53H-29Z" fill="var(--paper)" />
      {CODE.map(([left, top, width, color], line) => (
        <rect key={top} className="code-line" x={left} y={top} width={width} height="3.6" fill={color} style={{ "--line": line } as CSSProperties} />
      ))}
      <path d="M-52 -42H58V-36H54V0H49V-36H-43V0H-48V-36H-52Z" fill="var(--paper)" />
      <path d="M40 -52H49V-42H40Z" fill="var(--fast)" />
      <g fill="#1f0f2b">
        <path d="M-17 -24H-11V-4H-1V0H-27V-4H-17Z" />
        <path d="M-32 -27H4V-21H-32Z" />
      </g>
      <g fill="var(--fast)">
        <path className="typing-arm" d="M-27 -52L-35 -40L-30 -34L-20 -44Z" />
        <path className="typing-arm typing-arm-late" d="M-1 -52L7 -40L2 -34L-8 -44Z" />
        <path d={PERSON} />
      </g>
      <circle cx="-14" cy="-67" r="10.5" fill="#1f0f2b" />
      <path d="M-26 -66C-27 -84 -1 -84 -2 -66" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <path d="M-28 -71H-23V-61H-28ZM-5 -71H0V-61H-5Z" fill="var(--accent)" />
    </g>
  );
}
