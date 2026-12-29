import type { CSSProperties, SVGProps } from "react";
import { betweenRoads, BUTTERFLY, columnPlaces, grassPath, type Place, seen, surfacePath } from "@/lib/paper/butterfly";
import { type Bridge as BridgeShape, bridgeHeight, bridgePath, STANDING } from "@/lib/paper/scene";

// The pieces every paper scene is cut from. The stylesheet moves their shadows with the sun.

/** An edge that starts past the left side and ends past the right, or a moved sheet would show a gap. */
const pastTheSides = (edge: string) => `${edge.replace(/^M0 ([\d.]+)/, "M-90 $1L0 $1")}H1530`;

type SheetProps = {
  /** The top edge, starting at x = 0. */
  edge: string;
  color: string;
  /** How far down the sheet goes. */
  bottom: number;
};

/** One sheet that fills the width: two shadows, the paper, and the light on its cut edge. */
export function Sheet({ edge, color, bottom }: SheetProps) {
  const top = pastTheSides(edge);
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

/** A flat road on the ground, with a barrier between the two directions. */
export function Highway({ path, width }: { path: string; width: number }) {
  const line = pastTheSides(path);
  return (
    <g className="road">
      <path className="road-shade" d={line} strokeWidth={width} />
      <path className="road-edge" d={line} strokeWidth={width + 3} />
      <path className="road-top" d={line} strokeWidth={width} />
      <path className="road-dashes" d={line} transform={`translate(0 ${-width / 4})`} />
      <path className="road-dashes" d={line} transform={`translate(0 ${width / 4})`} />
      <path className="road-barrier" d={line} />
    </g>
  );
}

/** A road on columns. The columns go into the ground, so draw the sheet in front after it. */
export function Bridge({ points, width, columns, ground, isOneWay = false }: BridgeShape & { isOneWay?: boolean }) {
  const line = bridgePath(points);
  const thick = width * 0.62;
  const under = width / 2 + thick;
  const shape = (
    <>
      {columns.map((x) => {
        const top = bridgeHeight(points, x) + under - 3;
        const [head, foot] = [width * 0.95, width * 0.24];
        // One column that opens out under the deck.
        return <path key={x} className="bridge-column" d={`M${x - head} ${top}H${x + head}C${x + foot * 2} ${top + 5} ${x + foot} ${top + 9} ${x + foot} ${top + 17}V${ground}H${x - foot}V${top + 17}C${x - foot} ${top + 9} ${x - foot * 2} ${top + 5} ${x - head} ${top}Z`} />;
      })}
      <path className="bridge-side" d={line} strokeWidth={thick} transform={`translate(0 ${(width + thick) / 2})`} />
    </>
  );
  return (
    <g className="road">
      <g className="bridge-shade">{shape}</g>
      {shape}
      <path className="road-edge" d={line} strokeWidth={width + 3} />
      <path className="road-top" d={line} strokeWidth={width} />
      {!isOneWay && <path className="road-dashes" d={line} />}
    </g>
  );
}

/** What lies on the ground under the butterfly: grass, the shadows of the loops, and the road under the bridge. */
export function ButterflyGround({ loops, top, bottom }: { loops: Place[][]; top: number; bottom: number }) {
  const line = `M${BUTTERFLY.x} ${top}V${bottom}`;
  return (
    <g className="road">
      {loops.map((loop, i) => (
        <path key={i} className="butterfly-grass" d={grassPath(loop)} />
      ))}
      {loops.map((loop, i) => (
        <path key={i} className="butterfly-shade" d={surfacePath(loop, 9, true)} />
      ))}
      <path className="road-edge" d={line} strokeWidth={BUTTERFLY.gap * 4 + 4} />
      <path className="road-top" d={line} strokeWidth={BUTTERFLY.gap * 4} />
      <path className="road-dashes" d={line} />
    </g>
  );
}

/** Loops that climb from the road on the ground to the bridge, on columns of their own. */
export function ButterflyLoops({ loops }: { loops: Place[][] }) {
  return (
    <g className="road">
      {loops.map((loop, i) => (
        <g key={i}>
          {columnPlaces(loop).map((place) => {
            const [deck, ground] = [seen(place), seen({ ...place, z: 0 })];
            return <path key={place.x} className="bridge-column" d={`M${deck.x - 7} ${deck.y + 6}H${deck.x + 7}L${deck.x + 2.5} ${deck.y + 13}V${ground.y}H${deck.x - 2.5}V${deck.y + 13}Z`} />;
          })}
          <path className="loop-side" d={surfacePath(betweenRoads(loop), 10)} transform="translate(0 6)" />
          <path className="loop-side" d={surfacePath(betweenRoads(loop), 10)} transform="translate(0 3)" />
          <path className="loop-edge" d={surfacePath(betweenRoads(loop), 10)} />
          <path className="loop-top" d={surfacePath(loop, 8)} />
        </g>
      ))}
    </g>
  );
}

/** The last bit of the road under the bridge, across the grass and onto the highway. */
export function ButterflyRoadEnd({ top, bottom }: { top: number; bottom: number }) {
  const line = `M${BUTTERFLY.x} ${top}V${bottom}`;
  return (
    <g className="road">
      <path className="road-edge" d={line} strokeWidth={BUTTERFLY.gap * 4 + 4} />
      <path className="road-top" d={line} strokeWidth={BUTTERFLY.gap * 4} />
    </g>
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
