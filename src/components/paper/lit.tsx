"use client";

import { useEffect, useLayoutEffect, useRef, type HTMLAttributes, type RefObject } from "react";
import { shadowVars, type LightVars } from "@/lib/paper/light";
import { sun } from "@/lib/paper/sun";

/** Writes the values that changed. */
export function writeVars(element: HTMLElement, vars: LightVars) {
  for (const [name, value] of Object.entries(vars)) {
    if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
  }
}

/** Calls back while an element is on the screen, or close to it. Return a function to run when it leaves. */
export function useWhileInView(ref: RefObject<HTMLElement | null>, whileInView: (element: HTMLElement) => () => void) {
  const callback = useRef(whileInView);
  useEffect(() => {
    callback.current = whileInView;
  });
  // A layout effect stops watching in the same moment the page is taken away. A plain effect stops a little
  // later, and the last calls in between would look for parts of the page that are gone.
  useLayoutEffect(() => {
    const element = ref.current!;
    let leave: (() => void) | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          leave ??= callback.current(element);
        } else {
          leave?.();
          leave = null;
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      leave?.();
    };
  }, [ref]);
}

/** Lets the sun's shadows fall on an element. Parts that are off the screen are left alone. */
export function useSunlight(ref: RefObject<HTMLElement | null>) {
  useWhileInView(ref, (element) => {
    const update = () => writeVars(element, shadowVars(sun.now()));
    update();
    return sun.subscribe(update);
  });
}

type LitProps = HTMLAttributes<HTMLElement> & { as?: "section" | "footer" | "div" };

/** A part of the page that the sun shines on. */
export function Lit({ as: Tag = "section", ...props }: LitProps) {
  const ref = useRef<HTMLElement & HTMLDivElement>(null);
  useSunlight(ref);
  return <Tag ref={ref} {...props} />;
}
