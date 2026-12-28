"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSunGoal } from "@/components/hero-stage";
import { shadowVars, timeOfDay } from "@/lib/paper/light";
import { sun } from "@/lib/paper/sun";
import { writeVars } from "@/components/paper/lit";

const never = () => () => {};

/** A small sun slider in the corner, for when the big sun is off the screen. */
export function SunDock() {
  const dockRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isSunInView, setIsSunInView] = useState(pathname === "/");
  const [isOpen, setIsOpen] = useState(false);
  const [isAside, setIsAside] = useState(false);
  const goal = useSunGoal();
  // The slider would show the wrong time until the script runs, so it waits.
  const isReady = useSyncExternalStore(never, () => true, () => false);

  useEffect(() => sun.followClock(), []);

  useEffect(() => {
    const update = () => writeVars(dockRef.current!, shadowVars(sun.now()));
    update();
    return sun.subscribe(update);
  }, []);

  useEffect(() => {
    const scene = document.querySelector(".scene");
    if (!scene) return;
    const observer = new IntersectionObserver(([entry]) => setIsSunInView(entry.isIntersecting));
    observer.observe(scene);
    return () => {
      observer.disconnect();
      setIsSunInView(false);
    };
  }, [pathname]);

  // On a phone it steps aside while you read down the page, so it never sits on the words.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const top = window.scrollY;
      const isAtEnd = top + window.innerHeight >= document.documentElement.scrollHeight - 80;
      if (isAtEnd || top <= 0) setIsAside(false);
      else if (Math.abs(top - last) < 8) return;
      else setIsAside(top > last);
      last = top;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const dock = dockRef.current!;
    dock.querySelector("input")!.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!dock.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      dock.querySelector("button")!.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={dockRef}
      className="sun-dock"
      hidden={isSunInView || !isReady}
      data-open={isOpen ? "" : undefined}
      data-aside={isAside ? "" : undefined}
    >
      <label>
        <span aria-hidden="true">Sun</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(goal * 100)}
          onChange={(event) => sun.aim(Number(event.target.value) / 100, 14)}
          aria-label="Move the sun"
          aria-valuetext={timeOfDay(goal)}
        />
      </label>
      {/* Only on a phone: it opens the slider, and closes it again. */}
      <button
        type="button"
        className="sun-dock-button"
        aria-label={isOpen ? "Hide the sun slider" : "Show the sun slider"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      />
    </div>
  );
}
