const REPO = "https://github.com/Bluechai03/interval-walking-timer";

export type EvidenceLink = { label: string; href: string };

export const strutCaseStudy = {
  path: "/work/interval-walking-timer",
  eyebrow: "Case study",
  title: "Strut",
  support:
    "A timer for Japanese interval walking, and what real walks taught me while I built it.",
  // Numbers on this page are true on this date. Update them when they change.
  asOf: "19 November 2026",
  sections: [
    {
      id: "why",
      title: "Why I made it",
      paragraphs: [
        "I wanted a walking routine that's easy to follow and easy to stick with. Japanese interval walking is three minutes fast, three minutes slow, five rounds. It's easy to explain, but hard to do while watching a clock.",
        "Strut beeps and tells you out loud when to switch. It keeps the screen on, shows a target heart rate, and installs on your Home Screen.",
      ],
    },
    {
      id: "how",
      title: "How I built it",
      paragraphs: [
        "I built Strut with Claude Code, an AI coding assistant. I decide what to build and what to leave out, and Claude Code writes much of the code. I test every step on my own devices, and automated tests check it too. The rules are in a glossary and decision records.",
      ],
      links: [
        { label: "The glossary", href: `${REPO}/blob/main/GLOSSARY.md` },
        { label: "Setting up the Watch workout", href: `${REPO}/blob/main/docs/watch-workout.md` },
      ],
    },
    {
      id: "real-walks",
      title: "What real walks taught me",
      intro: "I found these on my own phone. The tests missed all three.",
      items: [
        {
          title: "My reminder didn't come",
          body: "I connected the timer to an Apple Watch workout with a Shortcut. On a real walk I locked my screen, and no reminder came. The Shortcut had opened Strut in Safari, and on iPhone only the installed app can send reminders. The walk now starts in the app, and the browser version tells you reminders won't come.",
          links: [{ label: "The fix", href: `${REPO}/pull/32` }],
        },
        {
          title: "The app forgot my name",
          body: "The first time I saved my name, the form went blank and asked again. Saving it had created my guest account, and the page thought I was someone new. I fixed it and added a test for that moment.",
          links: [{ label: "The fix", href: `${REPO}/pull/31` }],
        },
        {
          title: "A permission my local tests couldn't see",
          body: "Saving a name failed on my real Supabase project. New projects don't let signed-in people touch a table until you allow it, and my test database allowed it by default. The tests now start without that permission, like the real project.",
        },
      ],
    },
    {
      id: "rooms",
      title: "Walk with friends",
      status: "In progress",
      intro: "The hard part is the clock. Two phones rarely agree on the exact time, and everyone has to switch pace together. Each phone measures how far it is from the server's clock, and all the countdowns follow the server. I build this in small steps and test each one on my phone before the next. Four are done.",
      how: {
        label: "See how it works",
        text: "Each phone asks the server for the time a few times and trusts the quickest answer. This is the function from Strut, and it runs the demo above too.",
        // A test checks that this matches src/lib/server-clock.ts.
        code: `export const offsetFromSamples = (samples: ClockSample[]): number | null => {
  if (samples.length === 0) return null;
  const best = samples.reduce((a, b) => (b.receivedAt - b.sentAt < a.receivedAt - a.sentAt ? b : a));
  return best.server - (best.sentAt + best.receivedAt) / 2;
};`,
        links: [
          { label: "The code in Strut", href: `${REPO}/blob/main/src/lib/server-clock.ts` },
          { label: "The browser test with wrong clocks", href: `${REPO}/pull/40` },
        ],
      },
      works: [
        "Start a crew and share a four-letter code, a link or a QR code.",
        "A friend joins with just a name, and everyone sees who's here, live.",
        "Up to 8 people can join. The host can remove someone, and that person can't rejoin.",
        "Only people in a crew can see it, and every change goes through checked database functions.",
        "Everyone starts on the same beat. If you join late, you land in the right place.",
      ],
      next: [
        "Testing the Apple Watch workout inside a crew with friends.",
        "Checking the delete my data button on the live site.",
      ],
      links: [{ label: "Follow the work", href: `${REPO}/pulls?q=is%3Apr` }],
    },
    {
      id: "decisions",
      title: "Decisions I made",
      items: [
        {
          title: "I dropped step counting and the step goal",
          body: "A web page can't read your Watch's Health data. I tried a Shortcut that could, but everyone would have to set up about eleven actions by hand. That's too much to ask, and your Watch and iPhone already show your steps.",
          links: [
            { label: "The test", href: `${REPO}/pull/36` },
            { label: "Taking it out", href: `${REPO}/pull/37` },
          ],
        },
        {
          title: "I built crews inside Strut instead of a separate booking app",
          body: "A crew is a group of friends who walk the same plan on the same clock. I'd planned a class booking app to show a real backend and live updates. Walking with friends shows both, in an app I already use.",
          links: [
            { label: "The decision record", href: `${REPO}/blob/main/docs/adr/0001-rooms-inside-strut-on-supabase.md` },
          ],
        },
        {
          title: "Guests only, no sign-in, for now",
          body: "I built Google sign-in, then took it out. It put a login in front of a friend joining a walk, and it can fail from an installed iPhone app. Now they type four letters and a name, and they're in. Sign-in can come back later as an option.",
        },
        {
          title: "Elliptical and Bike are only different words",
          body: "I use Strut on the elliptical too, where \"Walk fast\" didn't fit. Now you can pick Walk, Elliptical or Bike, and only the words change. I tried Run, but it didn't make sense for an interval timer.",
          links: [{ label: "The change", href: `${REPO}/pull/42` }],
        },
        {
          title: "A fitness-app look, and fewer things on the first screen",
          body: "I wanted Strut to feel like a fitness app. The first screen shows your plan as three big numbers, and the bright colors start when you do. My first version showed every control, which was too much. They're now behind one Change plan button. I also built four color schemes and removed them, because one is enough.",
          links: [
            { label: "The new look", href: `${REPO}/pull/43` },
            { label: "The ready screen", href: `${REPO}/pull/50` },
            { label: "The tabs", href: `${REPO}/pull/51` },
            { label: "The finished screen", href: `${REPO}/pull/53` },
          ],
        },
      ],
    },
    {
      id: "checks",
      title: "How I checked it",
      items: [
        {
          title: "Automated tests on every change",
          body: "Automated tests run on every pull request. They cover the timer, the crew screens and the clocks. The most useful ones came from real problems on my phone.",
        },
        {
          title: "Database rules tested in SQL",
          body: "I test who can read and change each crew in SQL, on Supabase's own Postgres image. I weakened each rule on purpose to check that its test fails.",
          links: [{ label: "The SQL tests", href: `${REPO}/tree/main/supabase/tests` }],
        },
        {
          title: "Several browsers in one crew",
          body: "One test opens several browsers in one crew, with a real local database. One phone clock is 45 seconds fast and another is 30 seconds slow, and the countdowns still have to match. I broke the clock fix on purpose to check that the test fails.",
          links: [{ label: "The browser test", href: `${REPO}/pull/40` }],
        },
        {
          title: "A review before I trust it",
          body: "Shared walks were reviewed three ways before merging: against the project's standards, against what I'd asked for, and for design. The review found real problems, like a removed guest being able to rejoin. They're fixed.",
        },
        {
          title: "My own phone and Watch",
          body: "I've tried every step on my iPhone, and the Watch workout on my Apple Watch. That's how I found the three problems above.",
        },
      ],
    },
  ],
  screenshots: [
    { src: "/work/strut/strut-start.png", alt: "Strut's ready screen on a phone: a calm near-black card that says Ready to go, the plan as three big numbers (3 min fast, 3 min slow, 5 rounds), the effort strip and a Change plan button, with an amber Start button and the Workout, Crew and Settings tabs below.", caption: "Ready to go" },
    { src: "/work/strut/strut-plan.png", alt: "Strut's plan sheet: three ready-made plans (Classic, Gentle and Short) and three number tiles for Fast, Slow and Rounds, each with minus and plus buttons, and a Done button.", caption: "Changing the plan, one tap away" },
    { src: "/work/strut/strut-walking.png", alt: "Strut in the first fast phase on a crimson field: Walk fast, 2:58 left in huge numerals, a target heart rate, the effort strip and amber Pause and Done buttons.", caption: "Walking fast" },
    { src: "/work/strut/strut-done.png", alt: "Strut's finished screen on a calm green field: Walk complete, 30:00 in huge numerals, Well done, 15 min fast, 15 min slow and 5 rounds, the filled effort strip and an amber Go again button.", caption: "Walk complete" },
  ],
  screenshotNote:
    "Screenshots from a phone-sized browser window. The last one shows a saved walk.",
  links: [
    { label: "Open the app", href: "https://strutwalk.vercel.app" },
    { label: "View the code on GitHub", href: REPO },
  ],
} as const;
