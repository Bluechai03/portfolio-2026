// Moving along a line in a drawing that is 1440 wide and covers its box, the way Backdrop does.

/** Reads the height of a path at any x, from points measured once. Past the ends, the last slope goes on. */
export function readRoad(path: SVGPathElement) {
  const length = path.getTotalLength();
  const points = Array.from({ length: 201 }, (_, i) => path.getPointAtLength((length * i) / 200));
  return (x: number) => {
    const next = points.findIndex((point) => point.x >= x);
    const i = next === -1 ? points.length - 1 : Math.max(1, next);
    const [from, to] = [points[i - 1], points[i]];
    return from.y + ((to.y - from.y) * (x - from.x)) / (to.x - from.x);
  };
}

/** How big one unit of the drawing is in the box, and where the drawing starts. */
export function coverBox(box: HTMLElement, height: number) {
  const unit = Math.max(box.clientWidth / 1440, box.clientHeight / height);
  return { unit, left: (box.clientWidth - 1440 * unit) / 2, top: box.clientHeight - height * unit };
}

/** Where something is in a lane that goes around, from 0 to 1. `start` is where it began, `gone` how far the lane has moved. */
export const placeInLane = (start: number, gone: number) => (((start + gone) % 1) + 1) % 1;
