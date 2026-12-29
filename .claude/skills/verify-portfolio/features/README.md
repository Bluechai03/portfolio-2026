# Portfolio verification map

The maintained list of what a visitor can do on the site and how to prove each one. Read this first, then follow the file for the feature.

## Baseline preconditions

- `C=.claude/skills/verify-portfolio/scripts/control.mjs`, run from the repo root.
- `$C launch` printed `Ready`, and `$C doctor` has no `FAIL` line.
- The run was started by you. Never drive someone else's.
- Each recipe starts with its own `$C open`, which is a fresh visit. The site stores nothing, so there is no data to seed or restore.

## Driving conventions

- Commands are literal. Names and text are matched exactly.
- Run the commands of one recipe in order, without skipping. Later steps use the state that earlier ones left.
- Wait for a state with `see`, `gone` or `see-page`. Don't use fixed sleeps, except where a recipe says so.

## Proof and skip reporting

- Save `$C shot <feature>/<name>` before and after the action that matters, and look at the pictures.
- Name the sub-feature, the screen and the entry point you used. A second entry point is not proven by the first.
- Report a step you couldn't do with the command you tried and what was missing.

## Feature entry contract

Each file has a title, one paragraph on what the visitor gets, and four sections in this order: `Sub-features`, `How to get to it (user POV)`, `Driving it with control.mjs` and `Gotchas`. Keep code details out.

## Features

- [Find your way around](./find-your-way.md): the header, every page, the old address, and pages that load without jumping.
- [The sun](./sun.md): it follows the visitor's clock, and can be moved by hand, by keyboard or from the corner.
- [Hero traffic](./hero-traffic.md): the cars, the scooters and the person at the desk in the first screen.
- [Strut timer](./strut-timer.md): the sped-up walk on the home page.
- [Paper map](./paper-map.md): turning, dragging and lifting the hike map.
- [Paper plane](./paper-plane.md): the plane in the experience section.
- [Phones in sync](./phones-in-sync.md): the three countdowns in the Strut case study.
- [Get in touch](./get-in-touch.md): copying the email address, the resume and the profile links.
- [Playground](./playground.md): the four small interface demos.
