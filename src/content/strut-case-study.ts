const REPO = "https://github.com/Bluechai03/interval-walking-timer";

export type EvidenceLink = { label: string; href: string };

export const strutCaseStudy = {
  path: "/work/interval-walking-timer",
  eyebrow: "Case study",
  title: "Strut",
  support:
    "A timer for Japanese interval walking, and what I learned from using it on real walks.",
  // The facts on this page were checked against the app and its code on this date.
  asOf: "2 January 2027",
  sections: [
    {
      id: "why",
      title: "Why I made it",
      paragraphs: [
        "I wanted a walking routine that's easy to follow and easy to stick with. Japanese interval walking is three minutes fast, three minutes slow, five rounds. I didn't want to keep checking a clock while I walk.",
        "Strut beeps and tells you when to switch pace. It keeps the screen on if you like to see the countdown, and you can install it on your Home Screen.",
      ],
    },
    {
      id: "rooms",
      title: "Walk with friends",
      status: "In progress",
      intro: "Phones don't always have the exact same time, and everyone has to switch pace together. Each phone measures how far it is from the server's clock, and all the countdowns follow the server.",
      how: {
        label: "See how it works",
        text: "Each phone asks the server for the time a few times and uses the quickest answer. This is the function from Strut, and it runs the demo above too.",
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
        "Up to 8 people join with just a name, and see who's here, live.",
        "Everyone starts at the same time. If you join late, your countdown matches everyone else's.",
        "Only people in a crew can see it. The host can remove someone, and that person can't rejoin.",
      ],
      next: [
        "Testing the Apple Watch workout inside a crew with friends.",
        "Checking the delete my data button on the live site.",
      ],
    },
    {
      id: "checks",
      title: "How I checked it",
      intro: "Automated tests run on every pull request. The most useful ones came from real problems on my phone.",
      items: [
        {
          title: "How reminder requests are limited",
          body: "Starting, testing or canceling reminders takes server work. Strut limits how often each action can be requested. The code can use a database count so servers share the same limit. Tests check what happens when requests go over it.",
          links: [
            { label: "Rate limits", href: `${REPO}/pull/79` },
            { label: "The follow-up fix", href: `${REPO}/pull/90` },
          ],
        },
        {
          title: "Several browsers in one crew",
          body: "One test opens several browsers in one crew. One phone clock is 45 seconds fast and another is 30 seconds slow, and the countdowns still have to match. The slow one joins after the walk has started. I broke the clock fix on purpose to check that the test fails.",
          links: [
            { label: "The browser test", href: `${REPO}/blob/main/e2e/rooms.spec.ts` },
            { label: "When I added it", href: `${REPO}/pull/40` },
          ],
        },
        {
          title: "Database rules tested in SQL",
          body: "The tests check who can read and change each crew. I weakened each rule on purpose to check that its test fails.",
          links: [
            { label: "The rules", href: `${REPO}/blob/main/docs/security.md` },
            { label: "The SQL tests", href: `${REPO}/tree/main/supabase/tests` },
          ],
        },
      ],
    },
    {
      id: "how",
      title: "How I built it",
      paragraphs: [
        "I decide what goes into Strut, review the changes and try them on walks with my iPhone and Apple Watch. Claude Code writes most of the code.",
        "I typed the fix that lets only your own phone cancel your reminders. Claude explained the ideas, gave me some of the lines and reviewed each step.",
      ],
      links: [{ label: "The fix", href: `${REPO}/pull/97` }],
    },
    {
      id: "real-walks",
      title: "What I learned on real walks",
      intro: "I found these on my own phone. My tests didn't catch any of them.",
      items: [
        {
          title: "My reminder didn't come",
          body: "I locked my screen on a real walk, and no reminder came. My Apple Watch Shortcut had opened Strut in Safari, and on iPhone only the installed app can send reminders. The walk now starts in the app, and the browser version tells you reminders won't come.",
          links: [{ label: "The fix", href: `${REPO}/pull/32` }],
        },
        {
          title: "My reminders replaced each other",
          body: "On my iPhone, a new reminder could replace the last one without showing a banner. The test button in Settings helped me see it happen. Each reminder now gets its own notification tag. If reminders stop reaching your phone, Strut tells you and offers a fix.",
          links: [
            { label: "The test button", href: `${REPO}/pull/59` },
            { label: "Separate reminders", href: `${REPO}/pull/60` },
            { label: "Fix reminders", href: `${REPO}/pull/62` },
          ],
        },
        {
          title: "The app forgot my name",
          body: "The first time I saved my name, the form went blank and asked again. Saving it had created my guest account, and the page thought I was someone new. I added a test for that moment.",
          links: [{ label: "The fix", href: `${REPO}/pull/31` }],
        },
        {
          title: "A permission my local tests missed",
          body: "Saving a name failed on the real database. New Supabase projects block a table until you allow it, and my test database allowed it by default. The tests now start blocked too.",
        },
      ],
    },
    {
      id: "decisions",
      title: "Decisions I made",
      items: [
        {
          title: "Effort comes first",
          body: "My heart rate took a while to catch up when I changed pace, so I made effort the first thing Strut shows. On the fast parts, you should be able to get out a short sentence. On the slow parts, you can chat. If you enter your age, Strut also shows a rough heart rate guide for the fast parts.",
          links: [{ label: "The change", href: `${REPO}/pull/61` }],
        },
        {
          title: "I dropped step counting and the step goal",
          body: "A web page can't read your Watch's Health data. I tried a Shortcut that could, but everyone would have to set up about eleven actions by hand. Your Watch and iPhone already show your steps.",
          links: [
            { label: "The test", href: `${REPO}/pull/36` },
            { label: "Taking it out", href: `${REPO}/pull/37` },
          ],
        },
        {
          title: "Guests only, no sign-in, for now",
          body: "I built Google sign-in, then took it out. I didn't want anyone to log in just to join a friend's walk. Now they type a four-letter code and their name, and they're in.",
          links: [
            { label: "Why walks with friends live inside Strut", href: `${REPO}/blob/main/docs/adr/0001-rooms-inside-strut-on-supabase.md` },
          ],
        },
        {
          title: "Fewer things on the first screen",
          body: "My first version showed every button at once, and it was too much. Now you see your plan as three big numbers, and the rest is behind one Change plan button.",
          links: [
            { label: "The new look", href: `${REPO}/pull/43` },
            { label: "The ready screen", href: `${REPO}/pull/50` },
          ],
        },
      ],
    },
  ],
  screenshots: [
    { src: "/work/strut/strut-start.png", alt: "Strut's ready screen on a phone: a dark card that says Ready to go, the plan as three big numbers (3 min fast, 3 min slow, 5 rounds), the effort strip and a Change plan button, with an amber Start button and the Workout, Crew and Settings tabs below.", caption: "Ready to go" },
    { src: "/work/strut/strut-plan.png", alt: "Strut's plan sheet: three ready-made plans (Classic, Gentle and Short) and three number tiles for Fast, Slow and Rounds, each with minus and plus buttons, and a Done button.", caption: "Changing the plan" },
    { src: "/work/strut/strut-walking.png", alt: "Strut in the first fast phase on a red background: Walk fast, 2:58 left in very large numbers, a target heart rate, the effort strip and amber Pause and Done buttons.", caption: "Walking fast" },
    { src: "/work/strut/strut-done.png", alt: "Strut's finished screen on a green background: Walk complete, 30:00 in very large numbers, Well done, 15 min fast, 15 min slow and 5 rounds, the filled effort strip and an amber Go again button.", caption: "Walk complete" },
  ],
  screenshotNote:
    "Screenshots from a phone-sized browser window. The walking screen shows the earlier heart rate guidance. The last one shows a saved walk.",
  links: [
    { label: "Open the app", href: "https://strutwalk.vercel.app" },
    { label: "View the code on GitHub", href: REPO },
  ],
} as const;
