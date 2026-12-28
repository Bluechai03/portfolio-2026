import type { CSSProperties, SVGProps } from "react";
import { STANDING } from "@/lib/paper/scene";

// The pieces every paper scene is cut from. The stylesheet moves their shadows with the sun.

type SheetProps = {
  /** The top edge, starting at x = 0. */
  edge: string;
  color: string;
  /** How far down the sheet goes. */
  bottom: number;
};

/** One sheet that fills the width: two shadows, the paper, and the light on its cut edge. */
export function Sheet({ edge, color, bottom }: SheetProps) {
  // The sheet starts past the left side and ends past the right, or a moved shadow would show a gap.
  const top = `${edge.replace(/^M0 ([\d.]+)/, "M-90 $1L0 $1")}H1530`;
  const shape = `${top}V${bottom}H-90Z`;
  return (
    <>
      <path className="shade shade-far" d={shape} />
      <path className="shade shade-near" d={shape} />
      <path d={shape} fill={color} />
      <path className="lit-edge" d={top} />
    </>
  );
}

type StandingProps = { shape: keyof typeof STANDING; x: number; y: number; scale: number; color: string };

/** A flat piece standing on the ground, with its shadow. */
export function Standing({ shape, x, y, scale, color }: StandingProps) {
  const paths = STANDING[shape].map((d) => <path key={d} d={d} />);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="cast">{paths}</g>
      <g fill={color}>{paths}</g>
    </g>
  );
}

const EDGES = {
  a: "M-90 72V34H0C180 4 320 60 520 34S880 6 1080 38S1340 50 1440 20H1530V72Z",
  b: "M-90 72V20H0C220 58 400 10 640 32S1060 62 1200 30S1380 14 1440 36H1530V72Z",
} as const;

/** The cut top of a section, lying over the end of the one above. */
export function CutEdge({ color, cut = "a" }: { color: string; cut?: keyof typeof EDGES }) {
  return (
    <svg className="cut-edge" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
      <path className="cut-edge-shade" d={EDGES[cut]} />
      <path d={EDGES[cut]} fill={color} />
    </svg>
  );
}

/** A drawing that covers its box. */
export function Backdrop({ height, className = "", ...props }: SVGProps<SVGSVGElement> & { height: number }) {
  return (
    <svg className={`backdrop ${className}`} viewBox={`0 0 1440 ${height}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" {...props} />
  );
}

export const sinkBy = (pixels: number) => ({ "--sink": `${pixels}px` }) as CSSProperties;
