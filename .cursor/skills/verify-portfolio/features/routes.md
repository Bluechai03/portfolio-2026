# Build notes and supporting routes

Visitors read the build notes, explore the playground, and recover from a broken link.

## Sub-features

- routes — Visitors read the build notes, explore the playground, and recover from a broken link.

## How to get to it (user POV)

Open How I built this site in the footer, visit /system or /playground directly, or enter an invalid URL.

## Driving it with Playwright

Preconditions: Complete Launch and Doctor in the skill.

- Run `e2e/routes.spec.ts`. The footer and /system should reach /how-its-built, the playground should render its heading, and an invalid URL should return 404 with a working Go to the home page link.

## Gotchas

- The 404 journey expects Chromium’s resource error for the requested URL. Other page errors still fail the test.
