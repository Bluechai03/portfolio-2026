"use client";

import { useEffect, useRef } from "react";
import { Vehicle, type VehicleLook } from "@/components/paper/vehicles";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { coverBox, placeInLane, readRoad } from "@/lib/paper/road";

export type Lane = {
  /** How far below the road's line the wheels are. */
  y: number;
  /** Units of the drawing per second. Below 0 it goes to the left. One pace for a whole lane, so nobody drives into anybody. */
  pace: number;
  /** `start` is how far along the lane it begins, from 0 to 1. */
  vehicles: (VehicleLook & { start: number })[];
};

type TrafficProps = {
  /** The path to drive along, in the drawing's own units. */
  road: string;
  /** The height of the drawing. It is 1440 wide and covers the box around the traffic. */
  height: number;
  scale: number;
  /** From far to near. */
  lanes: Lane[];
};

/** Paper cars and scooters that follow the shape of the ground. */
export function Traffic({ road, height, scale, lanes }: TrafficProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const holder = holderRef.current!;
    const roadPath = roadRef.current!;
    let heightAt: ((x: number) => number) | null = null;
    const elements = [...holder.querySelectorAll<SVGSVGElement>(".vehicle")];
    const vehicles = lanes.flatMap((lane, index) => lane.vehicles.map(({ start }) => ({ start, index, y: lane.y })));
    const gone = lanes.map(() => 0);
    let inView = false;
    let box = { left: 0, top: 0, unit: 1, from: 0, length: 1440 };

    const place = () => {
      const groundAt = (heightAt ??= readRoad(roadPath));
      const { left, top, unit, from, length } = box;
      vehicles.forEach(({ start, index, y }, i) => {
        const x = from + placeInLane(start, gone[index]) * length;
        const slope = Math.atan2(groundAt(x + 16) - groundAt(x - 16), 32);
        const { style } = elements[i];
        style.transform = `translate3d(${(left + x * unit).toFixed(2)}px, ${(top + (groundAt(x) + y) * unit).toFixed(2)}px, 0) rotate(${slope.toFixed(4)}rad) scale(${(scale * unit).toFixed(4)})`;
        style.opacity = "1";
      });
    };

    const resize = new ResizeObserver(() => {
      const { unit, left, top } = coverBox(holder, height);
      // A narrow screen cuts off the sides of the drawing, so the lanes go around just past what you can see.
      const outside = 130 * scale;
      box = { unit, left, top, from: -left / unit - outside, length: holder.clientWidth / unit + 2 * outside };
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
      lanes.forEach(({ pace }, index) => {
        gone[index] = (gone[index] + (pace * seconds) / box.length) % 1;
      });
      place();
      return true;
    });

    return () => {
      resize.disconnect();
      view.disconnect();
      removeFrame();
    };
  }, [height, lanes, scale]);

  return (
    <div ref={holderRef} className="traffic" aria-hidden="true">
      <svg width="0" height="0">
        <path ref={roadRef} d={road} fill="none" />
      </svg>
      {lanes.flatMap(({ pace, vehicles }, index) =>
        vehicles.map(({ start, ...look }) => (
          <svg key={`${index} ${start}`} className="vehicle" width="2" height="2" viewBox="0 0 2 2">
            <Vehicle {...look} toLeft={pace < 0} />
          </svg>
        )),
      )}
    </div>
  );
}
