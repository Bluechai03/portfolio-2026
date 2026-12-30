import { InterchangeTraffic, type Driver } from "@/components/paper/interchange";
import { Backdrop, Garden, GroundRoad, Highway, RaisedRoad, RoadShade, Sheet, sinkBy, Standing } from "@/components/paper/cut-paper";
import type { ReactNode } from "react";
import { Cafe } from "@/components/paper/cafe";
import { Traffic, type Lane } from "@/components/paper/traffic";
import { METRO_CARRIAGE } from "@/components/paper/vehicles";
import { areaPath, DECKS, FLYOVER, HALF, HIGHWAY_LINE, LOOP, LOOP_CLIMB, LOOP_START, METRO_LINE, SWEEP } from "@/lib/paper/interchange";
import {
  CITY,
  DUNES,
  FRONT,
  HIGHWAY,
  LEFT_FACETS,
  MOUNTAINS,
  OASIS,
  RIGHT_FACETS,
  SCENE_HEIGHT,
  STARS,
  WINDOWS,
} from "@/lib/paper/scene";

// The UAE in cut paper: Dubai, the mountains, and flat ground with an interchange on four levels. Each sheet
// is its own layer, so the browser can move it without drawing it again. `data-depth` is how far it follows the mouse.

const SMALL = 0.36;
const CARRIAGES = ["front", undefined, undefined, "back"] as const;
const DRIVERS: Driver[] = [
  { drive: "highwayLeftFast", kind: "car", color: "var(--mint)", start: 0.3 },
  { drive: "highwayLeftFast", kind: "jeep", color: "var(--coral)", start: 0.78 },
  { drive: "highwayLeft", kind: "taxi", color: "#f3dfae", start: 0.12 },
  { drive: "highwayLeft", kind: "car", color: "var(--accent)", start: 0.62 },
  { drive: "highwayRight", kind: "jeep", color: "var(--teal)", start: 0.34 },
  { drive: "highwayRight", kind: "car", color: "var(--fast)", start: 0.72 },
  { drive: "highwayRightFast", kind: "car", color: "var(--coral)", start: 0.2 },
  { drive: "highwayRightFast", kind: "taxi", color: "#f3dfae", start: 0.9 },
  { drive: "bridgeLeft", kind: "car", color: "var(--coral)", start: 0.42 },
  { drive: "bridgeLeft", kind: "jeep", color: "var(--mint)", start: 0.86 },
  { drive: "bridgeRight", kind: "scooter", color: "var(--fast)", start: 0.62 },
  { drive: "bridgeRight", kind: "jeep", color: "var(--fast)", start: 0.86 },
  { drive: "loop", kind: "taxi", color: "#f3dfae", start: 0.41 },
  { drive: "flyover", kind: "car", color: "var(--mint)", start: 0.55 },
  { drive: "flyover", kind: "scooter", color: "var(--coral)", start: 0.85 },
  { drive: "sweep", kind: "car", color: "var(--accent)", start: 0.74 },
  ...CARRIAGES.map((nose, i): Driver => ({ drive: "metro", kind: "metro", color: "var(--paper)", nose, start: 0.62, behind: i * METRO_CARRIAGE * SMALL })),
];
// The near deck and the loop share the bridge, so they share a pace.
const PACES = {
  highwayRight: 46,
  highwayRightFast: 46,
  highwayLeft: 46,
  highwayLeftFast: 58,
  bridgeLeft: 40,
  bridgeRight: 36,
  loop: 36,
  flyover: 40,
  sweep: 40,
  metro: 74,
};

// People drive on the right in the UAE, so the lane closest to you goes to the right.
const HIGHWAY_TRAFFIC: Lane[] = [
  {
    y: -12,
    pace: -56,
    vehicles: [
      { kind: "jeep", color: "var(--teal)", start: 0.24 },
      { kind: "scooter", color: "var(--mint)", start: 0.62 },
    ],
  },
  {
    y: 22,
    pace: 64,
    vehicles: [
      { kind: "scooter", color: "var(--fast)", start: 0.4, box: "var(--paper)" },
      { kind: "taxi", color: "#f3dfae", start: 0.56 },
      { kind: "jeep", color: "var(--coral)", start: 0.94 },
    ],
  },
];

/** Gardens with round beds, like the ones the city plants between the ramps. */
const GARDENS = [
  { x: 150, y: 413, r: 80, beds: [[-34, 4, 34], [26, -16, 24], [44, 26, 16]] },
  { x: 412, y: 418, r: 40, beds: [[-16, 0, 24], [22, 6, 14]] },
  { x: 1104, y: 424, r: 66, beds: [[-22, 6, 26], [26, -8, 18]] },
] as const;

const layer = (name: string, ...pieces: ReactNode[]) => <Backdrop key={name} height={SCENE_HEIGHT}>{pieces}</Backdrop>;

/** The interchange from the ground up. A road that passes under another is on a lower layer. */
const LEVELS = [
  layer(
    "ground",
    <path key="loop garden" className="garden" d={areaPath(LOOP)} />,
    <path key="flyover garden" className="garden" d={areaPath(FLYOVER.slice(0, -40))} />,
    ...GARDENS.map((garden) => <Garden key={garden.x} {...garden} />),
    <GroundRoad key="highway" line={HIGHWAY_LINE} half={HALF.highway} />,
    ...[...DECKS, LOOP, FLYOVER, SWEEP, METRO_LINE].map((line, i) => <RoadShade key={i} line={line} half={HALF.ramp} />),
  ),
  layer(
    "ramps",
    <RaisedRoad key="sweep" line={SWEEP} half={HALF.ramp} apart={150} />,
    <RaisedRoad key="flyover" line={FLYOVER} half={HALF.ramp} apart={150} edges={[0.12, 1]} />,
    <RaisedRoad key="loop" line={LOOP_START} half={HALF.ramp} apart={150} edges={[0.5, 1]} />,
  ),
  layer(
    "bridge",
    ...DECKS.map((line, i) => <RaisedRoad key={i} line={line} half={HALF.deck} apart={170} />),
    <RaisedRoad key="loop" line={LOOP_CLIMB} half={HALF.ramp} apart={110} edges={[0, 0.8]} />,
  ),
  layer("metro", <RaisedRoad key="metro" line={METRO_LINE} half={HALF.metro} apart={120} isMetro />),
];

/** Planted in a row beside the road, like the real ones. */
const PALMS = [70, 210, 350, 1130, 1270, 1410];

const facet = (points: string) => <polygon key={points} points={points} />;

export function HeroScene() {
  return (
    <>
      <Backdrop height={SCENE_HEIGHT} className="sink stars" data-depth={2} style={sinkBy(130)} fill="var(--paper)">
        {STARS.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} />
        ))}
      </Backdrop>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={5} style={sinkBy(96)}>
        <path className="shade city-shade" d={CITY} />
        <path d={CITY} fill="var(--city)" />
        <path className="windows" d={WINDOWS} fill="#ffd36b" />
      </Backdrop>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={9} style={sinkBy(62)}>
        <Sheet edge={MOUNTAINS} color="var(--mountains)" bottom={600} />
        <g className="facets-left">{LEFT_FACETS.map(facet)}</g>
        <g className="facets-right">{RIGHT_FACETS.map(facet)}</g>
      </Backdrop>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={15} style={sinkBy(34)}>
        <Sheet edge={DUNES} color="var(--dunes)" bottom={600} />
      </Backdrop>
      <div className="backdrop sink" data-depth={18} style={sinkBy(24)}>
        <InterchangeTraffic height={SCENE_HEIGHT} scale={SMALL} paces={PACES} drivers={DRIVERS} layers={LEVELS} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={23} style={sinkBy(14)}>
        <Sheet edge={OASIS} color="var(--oasis)" bottom={600} />
        {PALMS.map((x) => (
          <Standing key={x} shape="palm" x={x} y={500} scale={0.52} color="var(--palms)" />
        ))}
        <Highway {...HIGHWAY} />
        <Cafe x={968} y={502} scale={0.82} />
      </Backdrop>
      <div className="backdrop sink" data-depth={23} style={sinkBy(14)}>
        <Traffic road={HIGHWAY.path} height={SCENE_HEIGHT} scale={1} lanes={HIGHWAY_TRAFFIC} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={32} style={sinkBy(0)}>
        <Sheet edge={FRONT} color="var(--ground)" bottom={600} />
      </Backdrop>
    </>
  );
}
