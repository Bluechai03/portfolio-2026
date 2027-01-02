# Interactive sun

Visitors move the sun to change the light and use the compact control after scrolling.

## Sub-features

- sun — Visitors move the sun to change the light and use the compact control after scrolling.

## How to get to it (user POV)

Open /, use the Move the sun slider, then scroll below the hero to reach the corner control.

## Driving it with Playwright

Preconditions: Complete Launch and Doctor in the skill.

- Run `e2e/paper.spec.ts`. Look for changes to the sky and slider state after drag or keyboard actions. On phone, use Show the sun slider when the corner control is collapsed.

## Gotchas

- The tests fix local time before loading and wait for the initial animation. The phone-only test intentionally skips desktop.
