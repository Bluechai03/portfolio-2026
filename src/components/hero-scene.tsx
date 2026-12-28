import { Backdrop, Sheet, sinkBy, Standing } from "@/components/paper/cut-paper";
import { Walker } from "@/components/paper/walker";
import {
  CITY,
  DUNES,
  FRONT,
  LEFT_FACETS,
  MOUNTAINS,
  OASIS,
  RIGHT_FACETS,
  SCENE_HEIGHT,
  STARS,
  WINDOWS,
} from "@/lib/paper/scene";

// The UAE in cut paper: Dubai, the mountains, the dunes and an oasis. Each sheet is its own layer, so the
// browser can move it without drawing it again. `data-depth` is how far it follows the mouse.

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
        <Standing shape="palm" x={1010} y={398} scale={0.72} color="var(--palms)" />
        <Standing shape="palm" x={1068} y={390} scale={0.52} color="var(--palms)" />
        <Standing shape="tent" x={1190} y={392} scale={0.8} color="var(--paper)" />
        <Standing shape="palm" x={300} y={420} scale={0.6} color="var(--palms)" />
      </Backdrop>
      <div className="backdrop sink" data-depth={15} style={sinkBy(34)}>
        <Walker road={DUNES} height={SCENE_HEIGHT} start={560} scale={0.62} coat="#c0392b" pace={15} />
      </div>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={23} style={sinkBy(14)}>
        <Sheet edge={OASIS} color="var(--oasis)" bottom={600} />
        <Standing shape="palm" x={520} y={508} scale={0.9} color="var(--palms)" />
        <Standing shape="palm" x={1292} y={500} scale={1} color="var(--palms)" />
      </Backdrop>
      <Backdrop height={SCENE_HEIGHT} className="sink" data-depth={32} style={sinkBy(0)}>
        <Sheet edge={FRONT} color="var(--ground)" bottom={600} />
      </Backdrop>
    </>
  );
}
