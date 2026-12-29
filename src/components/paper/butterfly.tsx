"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Vehicle, type VehicleLook } from "@/components/paper/vehicles";
import { BUTTERFLY, placeOnRoute, ROUTE_LENGTH, seen } from "@/lib/paper/butterfly";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { coverBox, placeInLane } from "@/lib/paper/road";

type ButterflyTrafficProps = {
  height: number;
  scale: number;
  /** Units of the drawing per second, for everyone. */
  pace: number;
  /** `start` is how far along the route it begins, from 0 to 1. */
  vehicles: (VehicleLook & { start: number })[];
  /** The bridge and the loops in front. Cars go under the bridge on one road and over it on the other. */
  children: ReactNode;
};

/** Paper cars that drive all four loops of the butterfly, one after the other. */
export function ButterflyTraffic({ height, scale, pace, vehicles, children }: ButterflyTrafficProps) {
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = holderRef.current!;
    const elements = [...holder.querySelectorAll<SVGSVGElement>(".vehicle")];
    let gone = 0;
    let inView = false;
    let box = { left: 0, top: 0, unit: 1 };

    const place = () => {
      const { left, top, unit } = box;
      vehicles.forEach(({ start }, i) => {
        const here = placeOnRoute(placeInLane(start, gone) * ROUTE_LENGTH);
        const { x, y } = seen(here);
        // A car is a flat piece, so it gets narrower as it turns away from you, and then faces the other way.
        const facing = (here.across < 0 ? -1 : 1) * Math.max(0.3, Math.abs(here.across));
        const isUnder = here.y < -BUTTERFLY.gap - 2 || (here.z < 1 && here.y < BUTTERFLY.gap);
        const { style } = elements[i];
        style.transform = `translate3d(${(left + x * unit).toFixed(2)}px, ${(top + (y + 3) * unit).toFixed(2)}px, 0) scale(${(scale * unit * facing).toFixed(4)}, ${(scale * unit).toFixed(4)})`;
        style.zIndex = isUnder ? "1" : String(300 + Math.round(here.y));
        style.opacity = "1";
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

    const removeFrame = addFrame((seconds) => {
      if (!inView || prefersReducedMotion()) return false;
      gone = (gone + (pace * seconds) / ROUTE_LENGTH) % 1;
      place();
      return true;
    });

    return () => {
      resize.disconnect();
      view.disconnect();
      removeFrame();
    };
  }, [height, pace, scale, vehicles]);

  return (
    <div ref={holderRef} className="traffic butterfly-traffic" aria-hidden="true">
      {children}
      {vehicles.map(({ start, ...look }) => (
        <svg key={start} className="vehicle" width="2" height="2" viewBox="0 0 2 2">
          <Vehicle {...look} toLeft={false} />
        </svg>
      ))}
    </div>
  );
}
