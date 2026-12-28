# Paper plane

A visitor throws the paper plane in the experience section. It flies off the right side and comes home from the left.

## Sub-features

- `plane-throw` sends the plane away and brings it back to where it was.
- `plane-less-motion` keeps it still for a visitor who asked for less motion.

## How to get to it (user POV)

- Choose `Throw the plane` under `Early proofs of concept` on the home page.

## Driving it with control.mjs

- **Before.** Run `$C open /`, `$C scroll-to button "Throw the plane"` and `$C plane`. `flying` is `false`. Note `x`.
- **Throw.** Run `$C click button "Throw the plane"`, `$C plane`, `sleep 1` and `$C shot paper-plane/flying`. `flying` is `true`, and the picture shows the plane gone from its sheet.
- **Home again.** Run `sleep 4` and `$C plane`. `flying` is `false` and `x` is within a few pixels of the first one.
- **Less motion.** Run `$C open / --reduced-motion`, `$C click button "Throw the plane"` and `$C plane`. `flying` is `false`.

## Gotchas

- The flight takes 3.6 seconds, and pressing the button again during it does nothing.
