export const site = {
  name: "Anna Montero",
  role: "Frontend-leaning full-stack engineer",
  url: "https://annamontero.dev",
  email: "montero.katreena@gmail.com",
  github: "https://github.com/Bluechai03",
  linkedin: "https://www.linkedin.com/in/anna-montero-3a36301a4/",
  resume: "/resume.pdf",
  heroSupport:
    "Hi, I'm Anna! I'm a frontend-leaning full-stack engineer in Dubai. For 4+ years I've been taking web products from Figma to release with React, Next.js and TypeScript. I'm open to product engineer roles, remote or in Dubai.",
  about: {
    headline: "A bit about me",
    body: [
      "I mostly work on the frontend, and I'm interested in UI and UX design too. If something looks good but is annoying to use on a phone, I'm not done yet.",
      "My favorite part is turning a Figma file into something real, then seeing how people use it. At my current job, I use their feedback to improve the CMS pages I built.",
      "I like things simple, no bells and whistles. I bring up trade-offs and edge cases early, and if I don't know something, I'll tell you. I'm always open to learning.",
    ],
  },
  experience: {
    headline: "4+ years building for the web",
    intro:
      "I started in 2022. Here's what I've owned in my current role.",
    items: [
      {
        title: "Early proofs of concept",
        description:
          "I often get a new idea before it has a plan. I explore it, build it end to end, then hand it to the team.",
      },
      {
        title: "Figma to first release",
        description:
          "I've taken new products from design handoff to launch, working daily with design, QA, backend and DevOps.",
      },
      {
        title: "CMS pages, docs and dashboards",
        description:
          "I built CMS pages, a public developer docs portal and internal dashboards, then improved them based on how people used them.",
      },
      {
        title: "Real-time interfaces",
        description:
          "I built sections and data grids that update live over WebSockets.",
      },
    ],
  },
  projects: [
    {
      title: "Strut",
      description:
        "I wanted a simple way to get healthier, and a routine I'd stick with. Strut is a timer for Japanese interval walking: 3 minutes fast, 3 minutes slow. It tells you when to switch, and you follow along. You can walk with friends too, and everyone's countdown stays in sync even if a phone's clock is wrong.",
      status: "Live",
      preview: "timer",
      builtWith: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Playwright"],
      links: [
        { label: "Open the app", href: "https://strutwalk.vercel.app" },
        { label: "Read the case study", href: "/work/interval-walking-timer" },
      ],
    },
    {
      title: "Early Boots",
      description:
        "A demo website for a hiking company I made up. It shows the choices I make when I create a product, like using real places in the UAE and leaving out fake reviews. Walk along a 3D route and see which hike you'd pick.",
      status: "Live",
      preview: "map",
      builtWith: ["Next.js", "React", "TypeScript", "WebGL", "Playwright"],
      links: [
        { label: "Open the demo", href: "https://early-boots.vercel.app" },
        { label: "See the code on GitHub", href: "https://github.com/Bluechai03/early-boots" },
      ],
    },
    {
      title: "Portfolio 2026",
      description:
        "You're looking at it. The build notes explain what I chose and what I turned down.",
      status: "Live",
      preview: "portfolio",
      builtWith: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Playwright"],
      links: [
        { label: "View the code on GitHub", href: "https://github.com/Bluechai03/portfolio-2026" },
        { label: "Read the build notes", href: "/how-its-built" },
      ],
    },
  ],
  projectsIntro:
    "Each preview is a small working sample. Give it a try!",
  howProjectsAreMade:
    "I decide what to build and what to leave out, and I test it. Claude Code writes much of the code.",
  contactHeading: "Let's talk!",
  contactSupport:
    "I'm open to full-stack and product engineering roles, remote or here in Dubai. If any of my work caught your eye, I'd love to chat!",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
