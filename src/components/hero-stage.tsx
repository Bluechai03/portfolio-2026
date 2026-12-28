"use client";

import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { sinkBy } from "@/components/paper/cut-paper";
import { useSunlight, useWhileInView, writeVars } from "@/components/paper/lit";
import { skyVars, sunMargin, sunPosition, timeOfDay, type Stage } from "@/lib/paper/light";
import { addFrame, prefersReducedMotion, wake } from "@/lib/paper/loop";
import { SCENE_HEIGHT } from "@/lib/paper/scene";
import { FIRST_GOAL, sun } from "@/lib/paper/sun";

/** Where the sun is going, for the controls that show it. */
export const useSunGoal = () => useSyncExternalStore(sun.subscribe, sun.goal, () => FIRST_GOAL);

/** The first screen: the sky, the sun you can drag, and the paper scene that follows its light. */
export function HeroStage({ children, scene }: { children: ReactNode; scene: ReactNode }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const grabRef = useRef<number | null>(null);
  const goal = useSunGoal();

  useSunlight(heroRef);

  useWhileInView(heroRef, (hero) => {
    const update = () => {
      writeVars(hero, skyVars(sun.now(), sun.night()));
      const stage = stageRef.current;
      if (!stage) return;
      const { x, y } = sunPosition(sun.now(), sun.night(), stage);
      const radius = stage.sun / 2;
      sunRef.current!.style.transform = `translate3d(${x - radius}px, ${y - radius}px, 0)`;
      sunRef.current!.dataset.placed = "";
      // The hint sits beside the sun on a phone and above it on a wider screen.
      const hint = hintRef.current!;
      const isNarrow = stage.width < 700;
      const hintX = isNarrow ? x - radius - hint.offsetWidth - 14 : x - hint.offsetWidth / 2;
      hint.style.transform = `translate3d(${Math.max(16, hintX)}px, ${isNarrow ? y - 12 : y - radius - 44}px, 0)`;
      if (sun.now() === sun.goal()) hint.dataset.ready = "";
    };
    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = sceneRef.current!;
      stageRef.current = {
        width: hero.clientWidth,
        height: hero.clientHeight,
        scene: Math.max((clientWidth / 1440) * SCENE_HEIGHT, clientHeight),
        sun: sunRef.current!.offsetWidth,
      };
      update();
    });
    resize.observe(hero);
    const unsubscribe = sun.subscribe(update);
    return () => {
      resize.disconnect();
      unsubscribe();
    };
  });

  // The sheets shift a little with the mouse, the near ones more than the far ones.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const hero = heroRef.current!;
    const layers = [...sceneRef.current!.querySelectorAll<HTMLElement>("[data-depth]")];
    let look = 0;
    let lookGoal = 0;
    const onMove = (event: globalThis.PointerEvent) => {
      if (prefersReducedMotion()) return;
      lookGoal = event.clientX / hero.clientWidth - 0.5;
      wake();
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    const removeFrame = addFrame((seconds) => {
      if (Math.abs(lookGoal - look) < 0.001) return false;
      look += (lookGoal - look) * (1 - Math.exp(-5 * seconds));
      for (const layer of layers) {
        layer.style.transform = `translate3d(${(-look * Number(layer.dataset.depth)).toFixed(2)}px, 0, 0)`;
      }
      return true;
    });
    return () => {
      hero.removeEventListener("pointermove", onMove);
      removeFrame();
    };
  }, []);

  const hideHint = () => {
    hintRef.current!.dataset.used = "";
  };
  const track = () => {
    const stage = stageRef.current!;
    return { start: sunMargin(stage), length: stage.width - 2 * sunMargin(stage) };
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    hideHint();
    event.currentTarget.setPointerCapture(event.pointerId);
    const { start, length } = track();
    grabRef.current = event.clientX - start - sun.now() * length;
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (grabRef.current === null) return;
    const { start, length } = track();
    sun.aim((event.clientX - grabRef.current - start) / length, 16);
  };
  const letGo = () => {
    grabRef.current = null;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const from = sun.goal();
    const places: Record<string, number> = {
      ArrowLeft: from - 0.04,
      ArrowDown: from - 0.04,
      ArrowRight: from + 0.04,
      ArrowUp: from + 0.04,
      PageDown: from - 0.2,
      PageUp: from + 0.2,
      Home: 0,
      End: 1,
    };
    if (!(event.key in places)) return;
    event.preventDefault();
    hideHint();
    sun.aim(places[event.key], 9);
  };

  return (
    <div ref={heroRef} className="hero" id="top">
      {children}
      <div
        ref={sunRef}
        className="sun sink"
        style={sinkBy(150)}
        role="slider"
        tabIndex={0}
        aria-label="Move the sun"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(goal * 100)}
        aria-valuetext={timeOfDay(goal)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onLostPointerCapture={letGo}
        onKeyDown={onKeyDown}
      >
        <i className="sun-glow sun-glow-wide" />
        <i className="sun-glow" />
        <i className="sun-disc" />
        <i className="sun-moon"><i /></i>
      </div>
      <div ref={hintRef} className="sun-hint" aria-hidden="true">
        Drag the sun
      </div>
      <div ref={sceneRef} className="scene" aria-hidden="true">
        {scene}
      </div>
    </div>
  );
}
