"use client";

import { useEffect, useRef, useState } from "react";
import { SwapLabel } from "@/components/swap-label";
import { HIDDEN_OASIS } from "@/content/hidden-oasis";
import { Button } from "@/design-system";
import { createHikeMap } from "@/lib/paper/hike-map";

/** One of the maps from Early Boots, cut from sheets of paper. Drag it or press the button to turn it. */
export function HikeMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<ReturnType<typeof createHikeMap> | null>(null);
  const [isLifted, setIsLifted] = useState(false);

  useEffect(() => {
    const map = createHikeMap(canvasRef.current!, HIDDEN_OASIS);
    mapRef.current = map;
    return map.destroy;
  }, []);

  const toggleLift = () => {
    mapRef.current?.lift(!isLifted);
    setIsLifted(!isLifted);
  };

  return (
    <div>
      <canvas ref={canvasRef} role="img" aria-label="Paper map of the Hidden Oasis loop, with the route in white dots and four hikers near the top" className="hike-map" />
      <div className="demo-controls">
        <Button variant="dark" onClick={() => mapRef.current?.turn()}>Turn the map</Button>
        <Button variant="dark" onClick={toggleLift}>
          <SwapLabel labels={["Lift the sheets", "Put them back"]} current={isLifted ? "Put them back" : "Lift the sheets"} />
        </Button>
      </div>
      <p className="map-credit">Hidden Oasis loop. Map data © OpenStreetMap, Copernicus</p>
    </div>
  );
}
