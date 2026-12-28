export type Box = { left: number; top: number; right: number; bottom: number };
type Hint = { x: number; y: number; radius: number; width: number; height: number };

const GAP = 14;

/** Finds room for "Drag the sun" around the sun, away from the words and the sides of the screen. */
export function hintPlace({ x, y, radius, width, height }: Hint, words: readonly Box[], screen: number) {
  const beside = y - height / 2;
  const places = [
    { x: x - width / 2, y: y - radius - height - 2 * GAP },
    { x: x + radius + GAP, y: beside },
    { x: x - radius - GAP - width, y: beside },
    { x: x - width / 2, y: y + radius + GAP },
  ];
  const isFree = (place: { x: number; y: number }) =>
    place.x >= 16 &&
    place.x + width <= screen - 16 &&
    words.every(
      (word) =>
        place.x + width < word.left - 8 || place.x > word.right + 8 || place.y + height < word.top || place.y > word.bottom,
    );
  return places.find(isFree) ?? places[3];
}
