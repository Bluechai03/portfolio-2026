"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Vehicle, type VehicleLook } from "@/components/paper/vehicles";
import { distances, DRIVES, placeAt, SAME_TURN, seen } from "@/lib/paper/interchange";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { coverBox, placeInLane } from "@/lib/paper/road";

export type Driver = VehicleLook & {
  drive: keyof typeof DRIVES;
  /** How far along its drive it begins, from 0 to 1. */
  start: number;
  /** How far it is behind that, for the carriages of a train. */
  behind?: number;
};

type InterchangeTrafficProps = {
  height: number;
  scale: number;
  /** Units per second for each drive. One pace for a whole drive, so nobody drives into anybody. */
  paces: Record<keyof typeof DRIVES, number>;
  drivers: Driver[];
  /** The drawing of each layer, from the ground up. The vehicles on a layer are above it and under the next. */
  layers: ReactNode[];
};

const LAYER_STEP = 1000;

/** The interchange, with its vehicles between the levels: under the bridges they pass under, and on top of the one they drive on. */
export function InterchangeTraffic({ height, scale, paces, drivers, layers }: InterchangeTrafficProps) {
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = holderRef.current!;
    const elements = [...holder.querySelectorAll<SVGSVGElement>(".vehicle")];
    const routes = drivers.map(({ drive, start, behind = 0 }) => {
      const along = distances(DRIVES[drive]);
      const turn = distances(DRIVES[SAME_TURN[drive] ?? drive]).at(-1)!;
      return { line: DRIVES[drive], along, turn, wait: turn - along.at(-1)!, start: start - behind / turn, pace: paces[drive] / turn };
    });
    let seconds = 0;
    let inView = false;
    let box = { left: 0, top: 0, unit: 1 };

    const place = () => {
      const { left, top, unit } = box;
      routes.forEach(({ line, along, turn, wait, start, pace }, i) => {
        const { style } = elements[i];
        const gone = placeInLane(start, pace * seconds) * turn - wait;
        const isWaiting = gone < 0;
        style.opacity = isWaiting ? "0" : "1";
        if (isWaiting) return;
        const here = placeAt(line, along, gone);
        const { x, y } = seen(here);
        // A vehicle is a flat piece. It leans with its road, and gets narrower as it turns away from you.
        const facing = (here.across < 0 ? -1 : 1) * Math.max(0.3, Math.abs(here.across));
        const size = scale * unit;
        style.transform = `translate3d(${(left + x * unit).toFixed(2)}px, ${(top + (y + 2) * unit).toFixed(2)}px, 0) matrix(${(size * facing).toFixed(4)}, ${(size * here.down).toFixed(4)}, 0, ${size.toFixed(4)}, 0, 0)`;
        style.zIndex = String(here.layer * LAYER_STEP + 1 + Math.round(y));
      });
    };

    const resize = new ResizeObserver(() => {
      box = coverBox(holder, height);
      place();
    });
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      wake();
    });
    resize.observe(holder);
    view.observe(holder);

    const removeFrame = addFrame((passed) => {
      if (!inView || prefersReducedMotion()) return false;
      seconds += passed;
      place();
      return true;
    });

    return () => {
      resize.disconnect();
      view.disconnect();
      removeFrame();
    };
  }, [drivers, height, paces, scale]);

  return (
    <div ref={holderRef} className="traffic interchange" aria-hidden="true">
      {layers.map((layer, i) => (
        <div key={i} className="interchange-layer" data-layer={i} style={{ zIndex: i * LAYER_STEP }}>
          {layer}
        </div>
      ))}
      {drivers.map(({ drive, start, behind = 0, ...look }) => (
        <svg key={`${drive} ${start} ${behind}`} className="vehicle" data-drive={drive} width="2" height="2" viewBox="0 0 2 2">
          <Vehicle {...look} toLeft={false} />
        </svg>
      ))}
    </div>
  );
}
