# Home and contact

Visitors browse work and experience and find contact links and the résumé.

## Sub-features

- home — Visitors browse work and experience and find contact links and the résumé.

## How to get to it (user POV)

Open / and use the Primary navigation or the contact section.

## Driving it with Playwright

Preconditions: Complete Launch and Doctor in the skill.

- Run `e2e/home.spec.ts`. Check that section links scroll to their targets and that the Resume link returns a PDF.

## Gotchas

- Contact and profile links are checked without sending messages or signing into external sites.
