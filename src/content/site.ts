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
    "Hi, I'm Anna! I've been building web products for 5 years, including dashboards, real-time data and the API routes behind them. I work with React, Next.js and TypeScript. I also make things I use myself, like Strut.",
  about: {
    headline: "A bit about me",
    body: [
      "I mostly work on the frontend, and I enjoy UI and UX design too. If something looks nice but is annoying to use on a phone, I'll keep fixing it.",
      "My favorite part is turning a Figma file into something real, then seeing how people use it.",
      "I like adding fun little details, like the sun on this page, as long as everything stays easy to read. I bring up trade-offs and edge cases early, and if I don't know something, I'll tell you. I'm always open to learning.",
    ],
  },
  experience: {
    headline: "5 years building for the web",
    intro:
      "I started in 2021. Here's what I do in my current role.",
    role: "Frontend Developer",
    dates: "November 2022 to now",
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
        "I wanted a walking routine that's easy to follow and easy to stick with. Strut is a timer for Japanese interval walking: 3 minutes fast, 3 minutes slow. It tells you when to switch, and you follow along. You can walk with friends too, and everyone's countdown stays in sync.",
      status: "Live",
      myPart: {
        lead: "I came up with Strut and I decide every feature.",
        rest: "I test it on my own walks. On one of them my reminder never came, because iPhones only allow reminders from the installed app. Now the walk starts there. Built with Claude Code.",
      },
      builtWith: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Playwright"],
      links: [
        { label: "Open the app", href: "https://strutwalk.vercel.app" },
        { label: "Read the case study", href: "/work/interval-walking-timer" },
        { label: "See a fix I typed", href: "https://github.com/Bluechai03/interval-walking-timer/pull/97" },
      ],
    },
    {
      title: "Andagain",
      description:
        "Learn a dance from a video on your phone. Mirror it, slow it down and loop the part you're learning. You can save it that way too. Your phone makes the new video itself, and nothing is uploaded.",
      status: "In progress",
      myPart: {
        lead: "I came up with the idea and I decide how it works.",
        rest: "I test it on my own iPhone. In the first version, the loop jumped from count to count while I dragged it. Now it follows your finger and snaps to the count when you let go. Next, I'm adding saved loops and a way to open it offline. Built with Claude Code.",
      },
      builtWith: ["Next.js", "React", "TypeScript", "IndexedDB", "Tailwind CSS", "Playwright"],
      links: [
        { label: "Open Andagain", href: "https://dance-practice-ten.vercel.app" },
        { label: "See the code", href: "https://github.com/Bluechai03/dance-practice" },
      ],
    },
    {
      title: "Early Boots",
      description:
        "A made-up hiking company with four real hikes in the UAE. Pick a hike, turn the 3D map and move the group along the trail. Watch the shadows change as the sun moves across the sky.",
      status: "Live",
      myPart: {
        lead: "I chose the design and tested the demo.",
        rest: "The first version had a flat drawing of a mountain. I replaced it with maps you can explore. Next, I'll write a story where you guide the group around Wadi Shawka Dam. Built with Claude Code and Codex.",
      },
      builtWith: ["Next.js", "React", "TypeScript", "WebGL", "Strapi", "Playwright"],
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

export const notFound = {
  title: "This page isn't here",
  support: "The link may be old, or it has a typo.",
  action: "Go to the home page",
};
