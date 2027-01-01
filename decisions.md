## 2026-11-19 · No analytics that identify a visitor
- Decided by: Intent default
- Why: the site has no feature that needs visitor-level data, and a cookie banner would add friction for a short visit.
- Rejected: standard page analytics with cookies, because nothing on the site depends on them.
- Rests on: ethical default of minimum data collection.

## 2026-11-19 · The AI-assisted build disclosure stays in the case study
- Decided by: Intent default
- Why: the claim that Anna decides and tests while Claude Code writes much of the code is accurate, and the stance allows no claim the work cannot back up. Its position is the open question.
- Rejected: removing it, because a hidden method is a trust cost if discovered.
- Rests on: src/content/strut-case-study.ts, section "How I built it".

## 2026-11-19 · "How I built it" moves to second place in the Strut case study
- Decided by: the designer
- Why: a reader who stops after the first sections learns the method before crediting Anna with the code.
- Rejected: leaving it last, because a reader who stops early credits Anna with all the code and a reader who finds it last reads it as hidden.

## 2026-12-05 · Title is frontend-leaning full-stack engineer
- Decided by: the designer
- Why: the work includes the server side of Next.js products (API routes, route handlers, server actions, JWT auth), so "frontend developer" undersells it. The label keeps frontend first.
- Rejected: a longer line with "product-minded", because it was confusing on the first screen.

## 2026-12-27 · The site's text is in Anna's own voice: short, friendly and plain
- Decided by: the designer
- Why: the hero, About and build notes sounded stiff. The text now says hello, talks to the visitor and skips filler words, slogans and "so". Few exclamation marks.
- Rejected: a build note about the job title and one about where "How I built it" sits, because they explained how the site wants to be read instead of how it was made.
- Rests on: Anna's review of the copy, 27 December 2026.

## 2026-12-27 · Two projects, with this site linked from the contact section instead
- Decided by: the designer
- Why: a visitor is already looking at this site, and two strong projects read faster than three. Early Boots gets a page on what was chosen and why.
- Rejected: keeping Portfolio 2026 as a project with color swatches, because it led with the design system.

## 2026-12-27 · The Strut case study shows its real problems before its decisions
- Decided by: the designer
- Why: the problems found on real walks and the shared countdown are the hardest work, and most people don't read to the end. "How I built it" stays second.
- Rejected: keeping them near the end.

## 2026-12-27 · Each project says how it was made
- Decided by: the designer
- Why: a bold label on each project ("Made with Claude Code") and what Anna did is more exact than one line for the whole list, and a later project can say something different.
- Rejected: color alone, because a visitor can't tell what the color means.

## 2026-12-28 · The site is made of cut paper, lit by one sun
- Decided by: the designer
- Why: one material, one light and one thing to play with make the site easy to remember. Dragging the sun moves every shadow and takes the page from sunrise to night. The scene is from the UAE, where Anna lives.
- Rejected: a glass direction (slide a pane from outline to finished product) and a music player direction (turn a dial). Three were drawn before any code was written.
- Rests on: a working prototype that Anna reviewed, 28 December 2026.

## 2026-12-28 · Desert is the only set of colors
- Decided by: the designer
- Why: six sets were tried on the prototype and Desert was picked. A color menu would be one more thing to work out on a short visit.
- Rejected: rose, wadi, tangerine, lilac and newsprint, and keeping the menu.

## 2026-12-28 · Each project shows one working thing
- Decided by: the designer
- Why: a visitor should be impressed, not overwhelmed. Strut has its timer and Early Boots has its map. The shared countdown demo is in the Strut case study, with its code folded away.
- Rejected: a second Strut section on the home page for the countdown, because one demo per project is enough there.

## 2026-12-28 · The countdown demo runs Strut's own function
- Decided by: Claude Code, approved with the prototype
- Why: the demo is only proof if it runs the real code. src/lib/server-clock.ts is copied from Strut, and a test checks that the code shown in the case study is the code that runs.
- Rejected: a drawing of the idea, because nobody can check it.

## 2026-12-28 · No phone menu and no back to top button
- Decided by: Claude Code, approved with the prototype
- Why: the four links fit across a phone, and the corner now holds the sun slider. Resume is on the first screen, and LinkedIn and GitHub are in the contact section on every page.
- Rejected: keeping both, because the page is shorter to read with fewer controls.

## 2026-12-28 · Nothing jumps, and everything is easy to press
- Decided by: the designer
- Why: a page that moves while someone reads it feels broken. System fonts stand in at the same size until ours arrive, a button keeps its width when its words change, and everything you can press is at least 44 pixels. On a phone the sun slider waits behind a small sun, because open it lay on the words.
- Rejected: hiding the text until the fonts arrive.
- Rests on: e2e/stability.spec.ts, which adds up the layout shift on every page with late fonts.

## 2026-12-28 · The sun starts where it is for the visitor
- Decided by: the designer
- Why: someone who opens the site at night sees the night, and it follows the seasons. The time zone is named after a city, and that is close enough for sunrise and sunset. Once a visitor drags the sun, it stays where they put it.
- The light is set by a small script in the head before the first paint, because the page is built ahead of time and used to show a sunrise first. The sun or moon then rises into its place.
- Rejected: asking for a location or looking it up from the network address, because this isn't worth anyone's location.

## 2026-12-28 · The Early Boots hikers stand on the paper map
- Decided by: the designer
- Why: they're the people from Early Boots, and lifting the sheets now has a surprise in it. They jump, three of them fall off and the guide holds on. They all come back when the sheets go down.
- With reduced motion on, they look surprised and stay where they are.
- Rests on: the hiker tests in src/__tests__/paper.test.ts.

## 2026-12-28 · The page about this site is shorter and sounds like the designer
- Decided by: the designer
- Why: "the how I built this site page especially doesn't sound like me". It's now called "How I built this site", starts with who did what, and has four parts, not six. The Early Boots, Strut and Playground pages got smaller edits.
- Rejected: explaining house rules like status words and sentence case on the page. They stay in GLOSSARY.md.

## 2026-12-28 · "Drag me!" sits inside the sun and the moon
- Decided by: the designer
- Why: it's clearer than a line of text beside the sun, and it can't cover the headline. It goes away once you drag.
- Rejected: a pointer icon. Words say what to do on a phone and a laptop.

## 2026-12-28 · Each project says whose idea it was
- Decided by: the designer
- Why: "Made with Claude Code. I chose the design and tested it" didn't show who owns the idea and the product decisions. The new lines do, and still say it was built with Claude Code.

## 2026-12-28 · The sun button steps aside on a phone
- Decided by: the designer asked for the site to look right on a phone. Claude Code chose how.
- Why: the small button sat on the words at the end of each line. It now goes away while you read down, and comes back when you scroll up or reach the end of the page. The same goes for a phone on its side.
- The moon also hangs lower on a phone, because at night it covered the resume link.
- Rejected: removing the button on phones, because it's the only way to move the light once the big sun is off the screen.
- Rests on: the sun tests in e2e/paper.spec.ts.

## 2026-12-29 · Roads with cars and scooters in the hero, and a café with the designer working inside
- Decided by: the designer asked for both. Claude Code chose how they fit.
- Why: the traffic makes the scene feel like Dubai, and the café shows who the site is about. Few vehicles and a slow pace, so the words stay first.
- Rejected: a desk out on the dune, because a café makes more sense there. Also the walking person in the hero, because the one in the Strut section already walks.
- Rests on: the traffic and reduced motion tests in e2e/paper.spec.ts.

## 2026-12-30 · The hero's ground is flat, with bridges stacked over the road
- Decided by: the designer, who knows the roads: "Realistically roads in dubai are flat but full of complex bridges". Claude Code studied the interchanges on Sheikh Zayed Road and drew them.
- Why: hills made it look like another country. Now there is a wide road on the ground with a barrier, a ramp that leaves it, and two bridges that cross above it on single columns.
- The scooters, the cars, the café and the person inside are drawn to one scale. Before, a rider was taller than a car, and the café was more than twice as wide as the cars beside it.
- On a short laptop screen the scene moves up, so the café stays on the first screen.
- Rejected: ramps that loop back, because a car seen from the side can't drive around one.
- Rests on: the bridge tests in src/__tests__/paper.test.ts, and the traffic and scale tests in e2e/paper.spec.ts.

## 2026-12-30 · A butterfly interchange in the hero
- Decided by: the designer: "add a butterfly roundabout thats infamous here in dubai". Claude Code drew it.
- Why: people who live in Dubai know the shape, and four green loops read as a butterfly at once. The first version lay flat on the ground. The designer: they "usually are situated higher up, from the ground to the air like a bridge". So the middle road is a bridge now, and the loops climb to it on columns.
- The cars drive all four loops in one go. A car gets narrower as it turns, like a paper cutout, which replaces the earlier rule against loops.
- Rests on: the butterfly tests in src/__tests__/paper.test.ts and e2e/paper.spec.ts.

## 2026-12-30 · The interchange follows photos of a real one
- Decided by: the designer, who sent two photos of an interchange on Sheikh Zayed Road: "verify that it has the same structure, from the levels and the way to traverses though each other". Claude Code drew it.
- Why: the butterfly had two levels and four equal loops, which no real interchange in the photos has. Now there are the same four levels: a wide highway on the ground, ramps, a bridge of two decks that crosses the highway at an angle, and the metro on single columns above them all. A loop climbs around a garden, and a flyover goes under the bridge, turns back and crosses over the highway.
- The roads are one model, seen from above and then drawn from the side, so the height at every crossing can be checked. The cars drive between the levels.
- This replaces the butterfly, the two level bridges and the ramp to the road in front.
- Rests on: the interchange tests in src/__tests__/paper.test.ts and e2e/paper.spec.ts.

## 2027-01-01 · Each project starts with what Anna did
- Decided by: the designer
- Why: the bold text is what people read first, and it says what Anna decided. "Built with Claude Code" stays on every project, as the last sentence.
- This replaces the bold "Built with Claude Code" label from 2026-12-27.
- Rests on: the project test in src/__tests__/site-content.test.ts.

## 2027-01-01 · Andagain is on the home page while it's still in progress
- Decided by: the designer asked for the card and its "In progress" label. Claude Code chose the layout.
- Why: anyone can already try the app, and the label says it isn't finished. Only unfinished projects show a label, because "Live" on the others says nothing new. "In progress" in GLOSSARY.md now means the first full version isn't done, even if people can try it.
- The card shows a picture of the app instead of a small demo. The app has its own sample dance, one tap away.
- The dancer in the picture is a real one, because the designer asked for something more realistic than the app's drawn sample dance. The clip is a free stock video from Mixkit (mixkit.co, "Five young people dancing a choreography in the street"), cropped, brightened a little and opened in the real app. The designer chose it because the dancer faces the camera, as in a choreography class. It is under the Mixkit Stock Video Free License (mixkit.co/license), which doesn't ask for a credit.
- The phone has the shape of an iPhone 17 (a 402 by 874 screen), because the designer asked for it. The picture shows the app filling the whole screen, as it does when opened from the Home Screen.
- Rejected: a case study page for now. It comes after the designer has learned a whole dance with the app.
- Rests on: the project test in src/__tests__/home-page.test.tsx.

## 2027-01-01 · Andagain comes before Early Boots, and the proof is easier to find
- Decided by: the designer said yes to the three changes. Claude Code suggested them and wrote the text.
- Why: Andagain is the main project, and its card now says that the phone makes the new video itself.
- The first sentence of the home page names dashboards, real-time data and API routes, which were only in Experience before.
- The Strut card links to the fix the designer typed. The case study links to the access rules, and says that its browser test covers someone who joins late.
- Rests on: the project tests in src/__tests__/site-content.test.ts and the evidence test in src/__tests__/strut-case-study.test.tsx.
