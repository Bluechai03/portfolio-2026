// The clock function from Strut, copied as it is, so the demo on the home page runs the real thing:
// https://github.com/Bluechai03/interval-walking-timer/blob/main/src/lib/server-clock.ts

export type ClockSample = {
  // Local time just before asking, and just after the answer arrived.
  sentAt: number;
  receivedAt: number;
  // What the server said the time was.
  server: number;
};

// The server's time minus ours, from the sample with the shortest round trip:
// the quickest answer is the one least blurred by the network.
export const offsetFromSamples = (samples: ClockSample[]): number | null => {
  if (samples.length === 0) return null;
  const best = samples.reduce((a, b) => (b.receivedAt - b.sentAt < a.receivedAt - a.sentAt ? b : a));
  return best.server - (best.sentAt + best.receivedAt) / 2;
};
