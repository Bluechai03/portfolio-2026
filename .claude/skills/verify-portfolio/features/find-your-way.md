# Find your way around

A visitor moves between the sections of the home page and the other pages. Every page loads whole, without jumping or scrolling sideways, and has a way back.

## Sub-features

- `way-sections` goes to a section of the home page from the header.
- `way-projects` opens each project's page and comes back.
- `way-in-progress` shows the project that is still being built, with its label and links.
- `way-notes` opens the build notes and the playground.
- `way-old-address` sends the old `/system` address to the build notes.
- `way-skip` lets a keyboard user skip the header.
- `way-whole` loads every page with no broken image, sideways scroll, jump or error.

## How to get to it (user POV)

- Choose `Work`, `Experience`, `About` or `Contact` in the header of the home page, or `See my work`.
- Choose `Read the case study` or `See what I chose and why` under a project. Andagain has `Open Andagain` and `See the code`, which leave the site.
- Choose `How I built this site` at the bottom of any page, and `Playground` at the top of the build notes.
- Choose `Back home` or `Anna Montero` at the top of any other page.

## Driving it with control.mjs

Preconditions:

- `$C open /` has just run. For the phone, use `$C open / --screen phone`.

- **Sections.** Run `$C click link "Experience"`, `$C see-page "/#experience"` and `$C shot find-your-way/experience`. The picture shows `5 years building for the web`.
- **A project.** Run `$C click link "Read the case study : Strut"` and `$C see-page /work/interval-walking-timer`. The heading is `Strut`.
- **Back.** Run `$C click link "Back home"` and `$C see-page /`.
- **The other project.** Run `$C click link "See what I chose and why : Early Boots"` and `$C see-page /work/early-boots`. The heading is `Early Boots`.
- **The project in progress.** Run `$C scroll-to heading "Andagain"`, `$C see "In progress"`, `$C link "Open Andagain"`, `$C link "See the code : Andagain"` and `$C shot find-your-way/andagain`. The first address is the dance app and the second is its repo. The picture shows the label beside or under the name, and the app on a phone.
- **Build notes.** Run `$C click link "How I built this site"` and `$C see-page /how-its-built`.
- **Playground.** Run `$C click link "Playground"` and `$C see-page /playground`.
- **Old address.** Run `$C open /system`. The `url` ends with `/how-its-built`.
- **Skip the header.** Run `$C open /`, `$C tab-to link "Skip to content"`, `$C shot find-your-way/skip`, `$C press Enter` and `$C see-page "/#main"`. `presses` is `1`, and the picture shows the link.
- **Whole pages.** Run `$C walk-through` on `/`, `/work/interval-walking-timer`, `/work/early-boots`, `/how-its-built` and `/playground`, on both screens, with `$C open <path> --screen <screen>` before each. `sidewaysScroll` is `0`, `layoutShift` is under `0.01`, and `brokenImages`, `errors` and `outside` are empty.

## Gotchas

- The links under a project have the project's name in them for screen readers, so the exact name is `Read the case study : Strut`.
- `Anna Montero` at the top of a page is a link, but on the home page it is the heading.
- `errors` keeps every error of the run, also from pages opened earlier. Each one starts with its page's address.
