import type { ComponentProps } from "react";
import { ButterflyTraffic } from "@/components/paper/butterfly";
import { Backdrop, Bridge, ButterflyGround, ButterflyLoops, ButterflyRoadEnd, Highway, Sheet, sinkBy, Standing } from "@/components/paper/cut-paper";
import { Cafe } from "@/components/paper/cafe";
import { Traffic, type Lane } from "@/components/paper/traffic";
import { LOOPS } from "@/lib/paper/butterfly";
import {
  BRIDGES,
  bridgePath,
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

// The UAE in cut paper: Dubai, the mountains, and flat ground with bridges and a butterfly interchange. Each sheet
// is its own layer, so the browser can move it without drawing it again. `data-depth` is how far it follows the mouse.

// People drive on the right in the UAE, so the lane closest to you goes to the right.
const TOP_TRAFFIC: Lane[] = [
  { y: -1, pace: -26, vehicles: [{ kind: "car", color: "var(--accent)", start: 0.36 }] },
  {
    y: 6,
    pace: 30,
    vehicles: [
      { kind: "jeep", color: "var(--fast)", start: 0.62 },
      { kind: "scooter", color: "var(--teal)", start: 0.14 },
    ],
  },
];
const BUTTERFLY_VEHICLES: ComponentProps<typeof ButterflyTraffic>["vehicles"] = [
  { kind: "taxi", color: "#f3dfae", start: 0.02 },
  { kind: "car", color: "var(--coral)", start: 0.33 },
  { kind: "jeep", color: "var(--mint)", start: 0.62 },
  { kind: "scooter", color: "var(--fast)", start: 0.95 },
];
// One way: off the road and up.
const RAMP_TRAFFIC: Lane[] = [{ y: 4, pace: -46, vehicles: [{ kind: "car", color: "var(--mint)", start: 0.22 }] }];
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

const BACK_LOOPS = LOOPS.slice(1, 3);
const FRONT_LOOPS = [LOOPS[0], LOOPS[3]];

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
        <Bridge {...BRIDGES.top} />
      </Backdrop>
      <div className="backdrop sink" data-depth={15} style={sinkBy(34)}>
        <Traffic road={bridgePath(BRIDGES.top.points)} height={SCENE_HEIGHT} scale={0.46} lanes={TOP_TRAFFIC} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={18} style={sinkBy(24)}>
        <ButterflyGround loops={LOOPS} top={357} bottom={500} />
        <ButterflyLoops loops={BACK_LOOPS} />
      </Backdrop>
      <div className="backdrop sink" data-depth={18} style={sinkBy(24)}>
        <ButterflyTraffic height={SCENE_HEIGHT} scale={0.38} pace={34} vehicles={BUTTERFLY_VEHICLES}>
          <Backdrop height={SCENE_HEIGHT}>
            <Bridge {...BRIDGES.butterfly} />
            <ButterflyLoops loops={FRONT_LOOPS} />
          </Backdrop>
        </ButterflyTraffic>
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={23} style={sinkBy(14)}>
        <Sheet edge={OASIS} color="var(--oasis)" bottom={600} />
        {PALMS.map((x) => (
          <Standing key={x} shape="palm" x={x} y={500} scale={0.52} color="var(--palms)" />
        ))}
        <ButterflyRoadEnd top={482} bottom={512} />
        <Bridge {...BRIDGES.ramp} isOneWay />
        <Highway {...HIGHWAY} />
        <Cafe x={968} y={502} scale={0.82} />
      </Backdrop>
      <div className="backdrop sink" data-depth={23} style={sinkBy(14)}>
        <Traffic road={bridgePath(BRIDGES.ramp.points)} height={SCENE_HEIGHT} scale={0.8} lanes={RAMP_TRAFFIC} />
        <Traffic road={HIGHWAY.path} height={SCENE_HEIGHT} scale={1} lanes={HIGHWAY_TRAFFIC} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={32} style={sinkBy(0)}>
        <Sheet edge={FRONT} color="var(--ground)" bottom={600} />
      </Backdrop>
    </>
  );
}
