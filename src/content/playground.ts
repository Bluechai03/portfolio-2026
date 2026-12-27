export const playground = {
  title: "UI Playground",
  support:
    "A place to try little interaction ideas before I put them in a real project. I keep the ones I like.",
  demos: [
    {
      id: "soft-press",
      title: "Soft press",
      note: "I like buttons that feel pressed, not bouncy. Try your mouse and keyboard.",
    },
    {
      id: "focus-path",
      title: "Focus path",
      note: "Press Tab to go through these. It should be easy to see where you are.",
    },
    {
      id: "reveal",
      title: "Quiet reveal",
      note: "Each line comes in just after the one before it.",
    },
    {
      id: "confirm-toast",
      title: "Confirm → toast",
      note: "Confirm first, then a small message tells you it worked.",
    },
  ],
} as const;
