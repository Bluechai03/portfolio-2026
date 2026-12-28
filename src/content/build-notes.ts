const REPO = "https://github.com/Bluechai03/portfolio-2026";

export const buildNotes = {
  path: "/how-its-built",
  title: "How this site is built",
  support:
    "What I chose, what I turned down, and links to the code.",
  sections: [
    {
      id: "stack",
      title: "What it runs on",
      paragraphs: [
        "Next.js 16 with the App Router, React 19, TypeScript and Tailwind CSS 4. The pages are built ahead of time and served from Vercel, which keeps the first load quick.",
        "Material UI is only on the Playground page. Everything else uses my own components.",
      ],
      links: [{ label: "The code on GitHub", href: REPO }],
    },
    {
      id: "checks",
      title: "How it's checked",
      paragraphs: [
        "Every pull request runs lint, a type check, unit tests and browser tests in GitHub Actions. The browser tests use desktop and iPhone-sized screens, and fail if a page logs an error.",
        "My favorite test presses and holds the buttons to check that nothing around them moves.",
        "I don't show a test count, because a number doesn't tell you what the tests catch. You can read them instead.",
      ],
      links: [
        { label: "The checks workflow", href: `${REPO}/blob/main/.github/workflows/checks.yml` },
        { label: "The browser tests", href: `${REPO}/tree/main/e2e` },
      ],
    },
    {
      id: "decisions",
      title: "Decisions, and what I turned down",
      items: [
        {
          title: "I don't track who visits",
          text: "I don't need that data, and you don't have to click away a cookie banner.",
          turnedDown: "Page analytics with cookies. Nothing here depends on them.",
        },
        {
          title: "The whole site is cut paper",
          text: "I wanted one material and one light, and something you can play with. I picked paper, then a sun you can drag. The hills, the skyline and the palms are from here in the UAE.",
          turnedDown: "Two other directions: glass panes, and a page that looks like a music player. Also five other sets of colors.",
        },
        {
          title: "I say that I use Claude Code",
          text: "I decide what to build and I test it. Claude Code writes much of the code, and I'd rather you hear that from me.",
          turnedDown: "Leaving it out and having you find out later.",
        },
      ],
      links: [{ label: "The full decision log", href: `${REPO}/blob/main/decisions.md` }],
    },
    {
      id: "rules",
      title: "Small rules that hold it together",
      items: [
        {
          title: "Sentence case everywhere",
          text: "Only the first word and names get a capital letter. The glossary says it, along with what each word on the site means.",
        },
        {
          title: "Status words mean one thing",
          text: "A project is Idea, Planned, In progress or Live. If I use any other word, a test fails.",
        },
        {
          title: "One sun lights every page",
          text: "The place of the sun is one number. It starts where the sun is for you right now, worked out from your time zone, and I never ask for your location. Every shadow, the sky and the time of day come from it, and you can still drag it.",
        },
        {
          title: "Buttons are cut from paper too",
          text: "A button drops onto its shadow when you press it, then springs back. With reduced motion on, it stays still.",
        },
      ],
      links: [
        { label: "The glossary", href: `${REPO}/blob/main/GLOSSARY.md` },
        { label: "The stylesheet", href: `${REPO}/blob/main/src/app/paper.css` },
        { label: "The code for the light", href: `${REPO}/blob/main/src/lib/paper/light.ts` },
      ],
    },
    {
      id: "cut",
      title: "What I left out",
      items: [
        {
          title: "A design system page",
          text: "This page replaced it. The old one showed three components and a few colors, which didn't say much about my work.",
        },
        {
          title: "Storybook",
          text: "I only have a few components. I'll add it when there's more to document.",
        },
        {
          title: "Accessibility claims",
          text: "I'm not claiming this site is accessible yet. I want to try it with VoiceOver on a phone first.",
        },
      ],
    },
  ],
} as const;
