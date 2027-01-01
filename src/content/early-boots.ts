const REPO = "https://github.com/Bluechai03/early-boots";

export const earlyBoots = {
  path: "/work/early-boots",
  eyebrow: "What I chose and why",
  title: "Early Boots",
  support: "A demo website for a made-up hiking company, and why I made it this way.",
  links: [
    { label: "Open the demo", href: "https://early-boots.vercel.app" },
    { label: "View the code on GitHub", href: REPO },
  ],
  screenshots: [
    {
      src: "/work/early-boots/first.jpg",
      alt: "The first version of the homepage: a large headline over a flat drawing of a dark mountain with an orange outline, on a pale background.",
      caption: "The first version",
    },
    {
      src: "/work/early-boots/now.jpg",
      alt: "The homepage now: four hikes as colorful 3D block maps on a purple and pink background, next to buttons for choosing the kind of hike you want.",
      caption: "Now",
    },
  ],
  sections: [
    {
      id: "design",
      title: "The design",
      items: [
        {
          title: "Maps you can play with",
          text: "The first version felt plain and empty to me. Now each hike is a 3D map, and you can walk a group along the route.",
          turnedDown: "The flat drawing, and a version built around photos.",
        },
        {
          title: "Still fast, even with 3D maps",
          text: "The maps are drawn without a 3D library, and only redrawn when something changes.",
          turnedDown: "Adding a library for just four maps.",
        },
      ],
      links: [
        { label: "The new design", href: `${REPO}/pull/16` },
        { label: "The map code", href: `${REPO}/tree/main/web/src/map` },
      ],
    },
    {
      id: "honest",
      title: "Real and made up",
      items: [
        {
          title: "Real hikes",
          text: "The company is made up, but the places, routes and heights are real. You can look them up.",
          turnedDown: "The made-up trails from the first version.",
        },
        {
          title: "No reviews",
          text: "The company isn't real, and I didn't want to make up reviews for it.",
          turnedDown: "Sample reviews and star ratings.",
        },
        {
          title: "It tells you it's a demo",
          text: "There's a message on your first visit, and a yellow strip that stays at the top. I don't want anyone to think they can book a hike.",
          turnedDown: "The small note I had at the bottom of the page.",
        },
      ],
    },
    {
      id: "words",
      title: "The words",
      items: [
        {
          title: "Short and plain",
          text: "When you're picking a hike, you just want to know how long it takes, how much it costs and how hard it is.",
          turnedDown: "Slogans and jokes.",
        },
      ],
    },
    {
      id: "how",
      title: "How I made it",
      paragraphs: [
        "Built with Claude Code, which drew the designs I chose from and wrote the code. I chose the idea and the design, said no to the versions that felt too plain, and tested the result.",
      ],
      links: [{ label: "The browser tests", href: `${REPO}/tree/main/e2e/tests` }],
    },
  ],
} as const;
