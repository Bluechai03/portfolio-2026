# Paper map

A hike map from Early Boots, cut from sheets of paper. A visitor can turn it and lift the sheets apart.

## Sub-features

- `map-turn` turns it with the button.
- `map-drag` turns it by dragging.
- `map-lift` lifts the sheets and puts them back.

## How to get to it (user POV)

- Choose `Turn the map` or `Lift the sheets` in the Early Boots section of the home page.
- Drag the map sideways.

## Driving it with control.mjs

- **Before.** Run `$C open / --at 2026-12-28T12:20:00+04:00`, `$C map` and `$C shot paper-map/before`. Note `picture`.
- **Lift.** Run `$C click button "Lift the sheets"`, `$C map` and `$C shot paper-map/lifted`. `picture` is different, and the image shows the sheets apart.
- **Put back.** Run `$C click button "Put them back"` and `$C map`. `picture` is the first one again.
- **Turn.** Run `$C click button "Turn the map"`, `$C map` and `$C shot paper-map/turned`. `picture` is different.
- **Drag.** Run `$C drag-map 120`. `picture` differs between `before` and `after`.
- **On a phone.** Run `$C open / --screen phone --at 2026-12-28T12:20:00+04:00`, `$C drag-map 120` and `$C shot paper-map/phone`. `picture` differs again.

## Gotchas

- `picture` is a fingerprint of the drawing. It only says whether two pictures are the same, so look at the images too.
- The map's shadows follow the sun, so don't move the sun during this recipe.
