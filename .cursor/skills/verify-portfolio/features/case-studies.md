# Case studies

Visitors read the Strut and Early Boots projects and see their illustrations.

## Sub-features

- case-studies — Visitors read the Strut and Early Boots projects and see their illustrations.

## How to get to it (user POV)

Open the work section on / and follow the project links. The case study URLs also work directly.

## Driving it with Playwright

Preconditions: Complete Launch and Doctor in the skill.

- Run `e2e/home.spec.ts -g "opens the Strut case study from the work section"` for the click, Strut heading and loaded images. Run `e2e/routes.spec.ts -g "Early Boots|case study|/work/"` for direct routes, Early Boots figures and the Open the app link.

## Gotchas

- The Early Boots test scrolls lazy images into view before checking that they loaded.
