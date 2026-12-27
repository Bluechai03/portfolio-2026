const REPO = "https://github.com/Bluechai03/early-boots";

export const earlyBoots = {
  path: "/work/early-boots",
  eyebrow: "What I chose and why",
  title: "Early Boots",
  support: "A demo website for a hiking company I made up, and the choices I made along the way.",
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
          text: "The first version felt plain and empty. Now each hike is a 3D map, and you can walk a group along the route.",
          turnedDown: "The flat drawing, and a version built around photos.",
        },
        {
          title: "Interactive, but still fast",
          text: "The maps are drawn without a 3D library, and only when something changes.",
          turnedDown: "Adding a library for four maps.",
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
          text: "Nobody has booked with this company. Any review would be fake.",
          turnedDown: "Sample reviews and star ratings.",
        },
        {
          title: "It tells you it's a demo",
          text: "A message on your first visit explains it, and a yellow strip stays at the top. I don't want anyone to think they can book a hike.",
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
          text: "When you pick a hike, you need the time, the price and how hard it is.",
          turnedDown: "Slogans and jokes.",
        },
      ],
    },
    {
      id: "how",
      title: "How I made it",
      paragraphs: [
        "I set the direction, turned down the versions I didn't like and tested the result. Claude Code drew the designs I chose from and wrote the code.",
      ],
      links: [{ label: "The browser tests", href: `${REPO}/tree/main/e2e/tests` }],
    },
  ],
} as const;
