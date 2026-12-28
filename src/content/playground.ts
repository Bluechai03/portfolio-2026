export const playground = {
  title: "UI playground",
  support:
    "A place to try little interaction ideas before I put them in a real project. I keep the ones I like.",
  demos: [
    {
      id: "soft-press",
      title: "Soft press",
      note: "The button sinks a little when you press it. Try it with your mouse and your keyboard.",
    },
    {
      id: "focus-path",
      title: "Focus path",
      note: "Press Tab to go through these. You should always be able to see where you are.",
    },
    {
      id: "reveal",
      title: "Quiet reveal",
      note: "Each line comes in just after the one before it.",
    },
    {
      id: "confirm-toast",
      title: "Confirm, then a message",
      note: "Confirm first, then a small message tells you it worked.",
    },
  ],
} as const;
