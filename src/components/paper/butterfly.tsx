"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Vehicle, type VehicleLook } from "@/components/paper/vehicles";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { coverBox, placeInLane } from "@/lib/paper/road";
import { BUTTERFLY, BUTTERFLY_ROUTE } from "@/lib/paper/scene";

type ButterflyTrafficProps = {
  height: number;
  scale: number;
  /** Units of the drawing per second, for everyone. */
  pace: number;
  /** `start` is how far along the route it begins, from 0 to 1. */
  vehicles: (VehicleLook & { start: number })[];
  /** The bridge over the middle. Cars go under it on one road and over it on the other. */
  children: ReactNode;
};

/** Paper cars that drive all four loops of the butterfly, one after the other. */
export function ButterflyTraffic({ height, scale, pace, vehicles, children }: ButterflyTrafficProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const holder = holderRef.current!;
    const route = routeRef.current!;
    const elements = [...holder.querySelectorAll<SVGSVGElement>(".vehicle")];
    let length = 0;
    let gone = 0;
    let inView = false;
    let box = { left: 0, top: 0, unit: 1 };

    const place = () => {
      length ||= route.getTotalLength();
      const { left, top, unit } = box;
      const { x: middleX, y: middleY, flat, gap } = BUTTERFLY;
      vehicles.forEach(({ start }, i) => {
        const at = placeInLane(start, gone) * length;
        const here = route.getPointAtLength(at);
        const next = route.getPointAtLength((at + 1) % length);
        // A car is a flat piece, so it gets narrower as it turns away from you, and then faces the other way.
        const across = next.x - here.x;
        const facing = (across < 0 ? -1 : 1) * Math.max(0.3, Math.abs(across));
        const isUnder = Math.abs(here.x) < gap + 2 && here.y < 2 * gap;
        const { style } = elements[i];
        style.transform = `translate3d(${(left + (middleX + here.x) * unit).toFixed(2)}px, ${(top + (middleY + here.y * flat + 3) * unit).toFixed(2)}px, 0) scale(${(scale * unit * facing).toFixed(4)}, ${(scale * unit).toFixed(4)})`;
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
      if (length) gone = (gone + (pace * seconds) / length) % 1;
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
      <svg width="0" height="0">
        <path ref={routeRef} d={BUTTERFLY_ROUTE} fill="none" />
      </svg>
      {children}
      {vehicles.map(({ start, ...look }) => (
        <svg key={start} className="vehicle" width="2" height="2" viewBox="0 0 2 2">
          <Vehicle {...look} toLeft={false} />
        </svg>
      ))}
    </div>
  );
}
