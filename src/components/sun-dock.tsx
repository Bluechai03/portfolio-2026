"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSunGoal } from "@/components/hero-stage";
import { shadowVars, timeOfDay } from "@/lib/paper/light";
import { sun } from "@/lib/paper/sun";
import { writeVars } from "@/components/paper/lit";

/** A small sun slider in the corner, for when the big sun is off the screen. */
export function SunDock() {
  const dockRef = useRef<HTMLLabelElement>(null);
  const pathname = usePathname();
  const [isSunInView, setIsSunInView] = useState(pathname === "/");
  const goal = useSunGoal();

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

  return (
    <label ref={dockRef} className="sun-dock" hidden={isSunInView}>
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
  );
}
