const REPO = "https://github.com/Bluechai03/portfolio-2026";

export const buildNotes = {
  path: "/how-its-built",
  title: "How I built this site",
  support: "What I used, what I chose and why. The code is on GitHub if you'd like to look around.",
  sections: [
    {
      id: "how",
      title: "How I made it",
      paragraphs: [
        "I made this site with Claude Code. I picked the design and the colors, looked at the previews, and kept asking for changes until I liked it. Claude Code wrote much of the code.",
        "It runs on Next.js, React, TypeScript and Tailwind CSS, and it's hosted on Vercel.",
      ],
      links: [{ label: "The code on GitHub", href: REPO }],
    },
    {
      id: "design",
      title: "How I chose the design",
      items: [
        {
          title: "Why it looks like paper",
          text: "I had three ideas to pick from, and I liked paper the most. The hills, the skyline and the palm trees are from here in the UAE.",
          turnedDown: "Glass panes, and a page that looks like a music player.",
        },
        {
          title: "The sun matches your time of day",
          text: "When you open the site, the sun is about where it is for you right now. You can drag it too, and the shadows will follow.",
          turnedDown: "Asking for your location. Your time zone is enough.",
        },
        {
          title: "There are things to play with",
          text: "Drag the sun, press the buttons, or lift the sheets of the map on the home page and see what happens to the hikers. If your device is set to reduce motion, they won't fall.",
          turnedDown: "A plain page. I wanted it to be interactive.",
        },
      ],
      links: [
        { label: "The code for the light", href: `${REPO}/blob/main/src/lib/paper/light.ts` },
        { label: "The full decision log", href: `${REPO}/blob/main/decisions.md` },
      ],
    },
    {
      id: "checks",
      title: "How it's tested",
      paragraphs: [
        "Every pull request runs lint, a type check, unit tests and browser tests. The browser tests open the pages on a laptop-sized and a phone-sized screen, and check that nothing jumps around while a page loads or when you press a button.",
      ],
      links: [
        { label: "The checks workflow", href: `${REPO}/blob/main/.github/workflows/checks.yml` },
        { label: "The browser tests", href: `${REPO}/tree/main/e2e` },
      ],
    },
    {
      id: "cut",
      title: "What I left out",
      items: [
        {
          title: "Visitor tracking",
          text: "I don't need that data, and you don't have to close a cookie banner.",
        },
        {
          title: "Storybook",
          text: "I only have a few components, and I don't see much value in adding it yet.",
        },
        {
          title: "Accessibility claims",
          text: "I haven't tried this site with VoiceOver on a phone yet. I'd like to do that before I say it's accessible.",
        },
      ],
    },
  ],
} as const;
