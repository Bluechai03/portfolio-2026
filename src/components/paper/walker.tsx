"use client";

import { useEffect, useRef } from "react";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";

const LEG = "M-5 -36L4 -36L3 -17L6 0L-3 0L-5 -17Z";

function Figure({ coat }: { coat?: string }) {
  return (
    <>
      <g data-swing={24} className="leg"><path d={LEG} /></g>
      <g data-swing={-24} className="leg"><path d={LEG} /></g>
      <path d="M-9 -34L-8 -66C-6 -72 6 -72 8 -66L9 -34Z" fill={coat} />
      <circle cx="1" cy="-81" r="9.5" />
      <g data-swing={-26} className="arm"><path d="M-3 -65L4 -65L5 -48L13 -40L9 -36L-1 -45Z" /></g>
    </>
  );
}

/** Reads the height of a path at any x, from points measured once. Past the ends, the last slope goes on. */
function readRoad(path: SVGPathElement) {
  const length = path.getTotalLength();
  const points = Array.from({ length: 201 }, (_, i) => path.getPointAtLength((length * i) / 200));
  return (x: number) => {
    const next = points.findIndex((point) => point.x >= x);
    const i = next === -1 ? points.length - 1 : Math.max(1, next);
    const [from, to] = [points[i - 1], points[i]];
    return from.y + ((to.y - from.y) * (x - from.x)) / (to.x - from.x);
  };
}

type WalkerProps = {
  /** The path to walk along, in the drawing's own units. */
  road: string;
  /** The height of the drawing. It is 1440 wide and covers the box around the walker. */
  height: number;
  start: number;
  scale: number;
  coat: string;
  /** How fast to walk. At 0 the walker slows down and stands still. */
  pace: number;
};

/** A paper person who follows the shape of the ground. */
export function Walker({ road, height, start, scale, coat, pace }: WalkerProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<SVGPathElement>(null);
  const figureRef = useRef<SVGSVGElement>(null);
  const paceRef = useRef(pace);

  useEffect(() => {
    paceRef.current = pace;
    wake();
  }, [pace]);

  useEffect(() => {
    const holder = holderRef.current!;
    const figure = figureRef.current!;
    const roadPath = roadRef.current!;
    let heightAt: ((x: number) => number) | null = null;
    let x = start;
    let speed = 0;
    let inView = false;
    let box = { left: 0, top: 0, unit: 1, from: 0, to: 1440 };
    let steps: Animation[] = [];

    const place = () => {
      heightAt ??= readRoad(roadPath);
      const { left, top, unit } = box;
      figure.style.transform = `translate3d(${left + x * unit}px, ${top + (heightAt(x) + 4) * unit}px, 0) scale(${scale * unit})`;
      figure.style.opacity = "1";
    };
    const makeSteps = () =>
      [...figure.querySelectorAll<SVGGElement>("[data-swing]")].map((limb) => {
        const angle = Number(limb.dataset.swing);
        return limb.animate([{ transform: `rotate(${angle}deg)` }, { transform: `rotate(${-angle}deg)` }], {
          duration: 460,
          direction: "alternate",
          iterations: Infinity,
          easing: "ease-in-out",
        });
      });

    const resize = new ResizeObserver(() => {
      const unit = Math.max(holder.clientWidth / 1440, holder.clientHeight / height);
      const left = (holder.clientWidth - 1440 * unit) / 2;
      // A narrow screen cuts off the sides of the drawing. The walk goes from just off one side of what you
      // can see to just off the other, so the walker is never away for long.
      const outside = 60 * scale;
      box = {
        unit,
        left,
        top: holder.clientHeight - height * unit,
        from: -left / unit - outside,
        to: (holder.clientWidth - left) / unit + outside,
      };
      place();
    });
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      wake();
    });
    resize.observe(holder);
    view.observe(holder);

    const removeFrame = addFrame((seconds) => {
      const goal = inView && !prefersReducedMotion() ? paceRef.current : 0;
      // Speeds up and slows down gently.
      speed += (goal - speed) * Math.min(1, seconds * 4);
      if (goal === 0 && speed < 1) {
        if (speed > 0) steps.forEach((step) => step.pause());
        speed = 0;
        return false;
      }
      if (steps.length === 0) steps = makeSteps();
      x += speed * seconds;
      if (x > box.to || x < box.from) x = box.from;
      const rate = Math.max(0.2, Math.round((speed / scale / 46) * 10) / 10);
      for (const step of steps) {
        if (step.playState !== "running") step.play();
        if (step.playbackRate !== rate) step.playbackRate = rate;
      }
      place();
      return true;
    });

    return () => {
      resize.disconnect();
      view.disconnect();
      removeFrame();
      steps.forEach((step) => step.cancel());
    };
  }, [height, scale, start]);

  return (
    <div ref={holderRef} className="walker-holder" aria-hidden="true">
      <svg ref={figureRef} className="walker" width="2" height="2" viewBox="0 0 2 2">
        <path ref={roadRef} d={road} fill="none" />
        <g className="cast"><Figure /></g>
        <g fill="#1f0f2b"><Figure coat={coat} /></g>
      </svg>
    </div>
  );
}
