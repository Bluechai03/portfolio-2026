import type { CSSProperties, SVGProps } from "react";
import { beside, columnPlaces, FLAT, linePath, onGround, type Place, seen, surfacePath } from "@/lib/paper/interchange";
import { STANDING } from "@/lib/paper/scene";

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

/** The highway on the ground under the interchange: four lanes each way, and a barrier. */
export function GroundRoad({ line, half }: { line: Place[]; half: number }) {
  const lanes = [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75];
  return (
    <g className="road">
      <path className="ground-edge" d={surfacePath(line, half + 3)} />
      <path className="ground-top" d={surfacePath(line, half)} />
      {lanes.map((lane) => (
        <path key={lane} className="lane-dashes" d={linePath(beside(line, lane * half))} />
      ))}
      <path className="ground-barrier" d={linePath(line)} />
    </g>
  );
}

/** A round garden, pressed flat like the ground, with round beds in it. */
export function Garden({ x, y, r, beds }: { x: number; y: number; r: number; beds: readonly (readonly [x: number, y: number, r: number])[] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${FLAT})`}>
      <circle className="garden" r={r} />
      {beds.map(([left, top, size]) => (
        <circle key={left} className="garden-bed" cx={left} cy={top} r={size} />
      ))}
    </g>
  );
}

/** What a raised road throws on the ground. Draw it before anything stands on the ground. */
export function RoadShade({ line, half }: { line: Place[]; half: number }) {
  return <path className="raised-shade" d={surfacePath(onGround(line.filter(({ z }) => z > 4)), half)} />;
}

type RaisedRoadProps = {
  line: Place[];
  half: number;
  /** How far apart the columns stand. */
  apart: number;
  /** Where the road has edges, from 0 to 1. Outside of that it opens onto the road it joins. */
  edges?: readonly [from: number, to: number];
  isMetro?: boolean;
};

/** A road on single columns. Where it is on the ground, it has no columns. */
export function RaisedRoad({ line, half, apart, edges = [0, 1], isMetro = false }: RaisedRoadProps) {
  const edged = line.slice(Math.floor(edges[0] * line.length), Math.ceil(edges[1] * line.length));
  // The side is as deep as the road is high, so a ramp grows out of the ground.
  const lowered = (by: number) => edged.map((place) => ({ ...place, z: place.z - Math.min(by, place.z) }));
  const deck = isMetro ? 6 : 7;
  const foot = isMetro ? 3.4 : 2.8;
  return (
    <g className={isMetro ? "road metro-road" : "road"}>
      {columnPlaces(line, apart).map((place) => {
        const [top, ground] = [seen(place), seen({ ...place, z: 0 })];
        const under = top.y + half * FLAT + deck - 3;
        // One column that opens out under the deck.
        return <path key={place.x} className="bridge-column" d={`M${top.x - 11} ${under}H${top.x + 11}L${top.x + foot} ${under + 7}V${ground.y}H${top.x - foot}V${under + 7}Z`} />;
      })}
      {[deck, deck / 2].map((by) => (
        <path key={by} className="raised-side" d={surfacePath(lowered(by), half + 2)} />
      ))}
      <path className="raised-edge" d={surfacePath(edged, half + 2)} />
      <path className="raised-top" d={surfacePath(line, half)} />
      {isMetro ? (
        [-0.5, 0.5].map((side) => <path key={side} className="metro-track" d={linePath(beside(line, side * half))} />)
      ) : (
        <path className="lane-dashes" d={linePath(line)} />
      )}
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
