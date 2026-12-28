export const site = {
  name: "Anna Montero",
  role: "Frontend-leaning full-stack engineer",
  url: "https://annamontero.dev",
  email: "montero.katreena@gmail.com",
  github: "https://github.com/Bluechai03",
  linkedin: "https://www.linkedin.com/in/anna-montero-3a36301a4/",
  resume: "/resume.pdf",
  heroRole: "Frontend-leaning full-stack engineer in Dubai",
  heroSupport:
    "Hi, I'm Anna! For 4+ years I've been taking web products from Figma to release with React, Next.js and TypeScript. I also make things I use myself, like Strut.",
  about: {
    headline: "A bit about me",
    body: [
      "I mostly work on the frontend, and I enjoy UI and UX design too. If something looks nice but is annoying to use on a phone, I'll keep fixing it.",
      "My favorite part is turning a Figma file into something real, then seeing how people use it.",
      "I like adding fun little details, like the sun on this page, as long as everything stays easy to read. I bring up trade-offs and edge cases early, and if I don't know something, I'll tell you. I'm always open to learning.",
    ],
  },
  experience: {
    headline: "4+ years building for the web",
    intro:
      "I started in 2022. Here's what I do in my current role.",
    items: [
      {
        title: "Requirements to release",
        art: "release",
        description:
          "I get the requirements, a new design or a backend update, then I build what's needed. I work with design, QA, backend and DevOps.",
      },
      {
        title: "The server side",
        art: "server",
        description:
          "I build API routes, server actions and sign-in for Next.js products, and connect them to other APIs.",
      },
      {
        title: "CMS pages, docs and dashboards",
        art: "pages",
        description:
          "I built CMS pages, a public developer docs portal and dashboards, then improved them based on how people used them.",
      },
      {
        title: "Real-time interfaces",
        art: "live",
        description:
          "I built sections and data grids that update live over WebSockets.",
      },
      {
        title: "Early proofs of concept",
        art: "plane",
        description:
          "I've built early versions of new ideas end to end, to see if they work.",
      },
    ],
  },
  projects: [
    {
      title: "Strut",
      description:
        "I wanted a walking routine that's easy to follow and easy to keep. Strut is a timer for Japanese interval walking: 3 minutes fast, 3 minutes slow. It tells you when to switch, and you follow along.",
      status: "Live",
      madeBy: { label: "Made with Claude Code", role: "I decide what goes in and test it on real walks." },
      builtWith: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Playwright"],
      links: [
        { label: "Open the app", href: "https://strutwalk.vercel.app" },
        { label: "Read the case study", href: "/work/interval-walking-timer" },
      ],
      hardPart: {
        title: "The hard part: three phones, one countdown",
        text: "You can walk with friends in Strut, and everyone has to switch pace together. But phones don't agree on the time. Each phone works out how far its clock is from the server's, then follows the server.",
        how: {
          label: "See how it works",
          text: "Each phone asks the server for the time a few times and trusts the quickest answer. This is the function from Strut, and it runs the demo on this page too.",
          // A test checks that this matches src/lib/server-clock.ts.
          code: `export const offsetFromSamples = (samples: ClockSample[]): number | null => {
  if (samples.length === 0) return null;
  const best = samples.reduce((a, b) => (b.receivedAt - b.sentAt < a.receivedAt - a.sentAt ? b : a));
  return best.server - (best.sentAt + best.receivedAt) / 2;
};`,
          links: [
            { label: "The code in Strut", href: "https://github.com/Bluechai03/interval-walking-timer/blob/main/src/lib/server-clock.ts" },
            { label: "The browser test with wrong clocks", href: "https://github.com/Bluechai03/interval-walking-timer/pull/40" },
          ],
        },
      },
    },
    {
      title: "Early Boots",
      description:
        "A demo website for a hiking company I made up. The hikes are real places in the UAE, and there are no fake reviews. Walk along a 3D route and see which hike you'd pick.",
      status: "Live",
      madeBy: { label: "Made with Claude Code", role: "I chose the design and tested it." },
      builtWith: ["Next.js", "React", "TypeScript", "WebGL", "Playwright"],
      links: [
        { label: "Open the demo", href: "https://early-boots.vercel.app" },
        { label: "See what I chose and why", href: "/work/early-boots" },
      ],
    },
  ],
  contactHeading: "Let's talk!",
  contactSupport:
    "If any of my work caught your eye, send me an email. I'd love to chat!",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
