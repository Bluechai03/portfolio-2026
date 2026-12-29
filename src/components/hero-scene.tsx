import { Backdrop, Road, Sheet, sinkBy, Standing } from "@/components/paper/cut-paper";
import { Coder } from "@/components/paper/coder";
import { Traffic, type Lane } from "@/components/paper/traffic";
import {
  CITY,
  DUNES,
  FRONT,
  LEFT_FACETS,
  MOUNTAINS,
  OASIS,
  RIGHT_FACETS,
  ROADS,
  SCENE_HEIGHT,
  STARS,
  WINDOWS,
} from "@/lib/paper/scene";

// The UAE in cut paper: Dubai, the mountains, the dunes and an oasis. Each sheet is its own layer, so the
// browser can move it without drawing it again. `data-depth` is how far it follows the mouse.

// People drive on the right in the UAE, so the lane closest to you goes to the right.
const DUNES_TRAFFIC: Lane[] = [
  {
    y: 28,
    pace: -34,
    vehicles: [
      { kind: "jeep", color: "var(--teal)", start: 0.2 },
      { kind: "scooter", color: "var(--fast)", start: 0.72 },
    ],
  },
  {
    y: 43,
    pace: 42,
    vehicles: [
      { kind: "taxi", color: "#f3dfae", start: 0.42 },
      { kind: "car", color: "var(--mint)", start: 0.92 },
    ],
  },
];
const OASIS_TRAFFIC: Lane[] = [
  {
    y: 20,
    pace: -52,
    vehicles: [{ kind: "scooter", color: "var(--mint)", start: 0.6 }],
  },
  {
    y: 38,
    pace: 62,
    vehicles: [
      { kind: "scooter", color: "var(--fast)", start: 0.14, box: "var(--paper)" },
      { kind: "jeep", color: "var(--coral)", start: 0.62 },
    ],
  },
];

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
        <Road {...ROADS.dunes} />
        <Standing shape="palm" x={1096} y={388} scale={0.72} color="var(--palms)" />
        <Standing shape="palm" x={1146} y={387} scale={0.52} color="var(--palms)" />
        <Standing shape="tent" x={1236} y={394} scale={0.8} color="var(--paper)" />
        <Standing shape="palm" x={300} y={418} scale={0.6} color="var(--palms)" />
      </Backdrop>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={15} style={sinkBy(34)}>
        <Coder x={990} y={403} scale={0.8} />
      </Backdrop>
      <div className="backdrop sink" data-depth={15} style={sinkBy(34)}>
        <Traffic road={DUNES} height={SCENE_HEIGHT} scale={0.62} lanes={DUNES_TRAFFIC} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={23} style={sinkBy(14)}>
        <Sheet edge={OASIS} color="var(--oasis)" bottom={600} />
        <Road {...ROADS.oasis} />
        <Standing shape="palm" x={520} y={508} scale={0.9} color="var(--palms)" />
        <Standing shape="palm" x={1360} y={494} scale={1} color="var(--palms)" />
      </Backdrop>
      <div className="backdrop sink" data-depth={23} style={sinkBy(14)}>
        <Traffic road={OASIS} height={SCENE_HEIGHT} scale={0.82} lanes={OASIS_TRAFFIC} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={32} style={sinkBy(0)}>
        <Sheet edge={FRONT} color="var(--ground)" bottom={600} />
      </Backdrop>
    </>
  );
}
