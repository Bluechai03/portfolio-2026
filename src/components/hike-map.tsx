"use client";

import { useEffect, useRef, useState } from "react";

// The Hidden Oasis loop from Early Boots, made smaller. Each letter is the height of one block,
// from A to Z, and a small letter is on the route.
const BLOCKS = [
  "TSRRPONMKLPTUTSRRRRQQPPSSTVW",
  "SRQQPNMLJKNRUSRQPQQQPOPQRSTV",
  "QPPPONMKJJLQTSQPOPPPOOOPQRSU",
  "RPOONMLKIIKORRQOOOOOONOPQRSS",
  "QPONMLKKIIKPQPONNNNNMNOPQQQQ",
  "QPONMLKJHILQPMLLLLKLMNOOPPOP",
  "PONMLKJIHIMPNLKKKJjjlMNMMNOP",
  "PONMKJIIHILNMLKKKjjJlLLLMNNO",
  "PONMKJIGHJJLKJJJijlmllKLPQQQ",
  "ONMLKJHGFHHIIJIhiLNnoNMLORRS",
  "ONMLJJHGEfffggggJLMNpONMNRSS",
  "NMLKIHHFeeFFFfGGIKLMPqPOMPQQ",
  "NLKIGGFeGJJIKKKLLMMOQrRRQPPQ",
  "MLJIGFEeIKMMMMMMNOOORsSSRQPQ",
  "LJIHFFEeKMNNNNNoppqrssTTSRQR",
  "KJHGEEdfKMMMNonoPQRssTTUSRRS",
  "MKJHECdFJKKLnooONNOQSTUVVTTT",
  "MKJHFDcdGIKLmMMNMMNPSTTUVTSS",
  "LKJIFECbdFJllKKLKKLNRSTUTSSR",
  "MKJIFEDBbDIkKJIIIKLNQSTUTSSR",
  "MKJIFEDBbDGjIgfGJKMPSTTTSSRQ",
  "LKJHFEDBaCFhhGeGILMOSTTTSRQQ",
  "KJIHEDCBaCFHGFeFILMOSSSSRQQP",
  "IHHGEDCBaDEFddeHKLLNSSSRQPON",
  "GFFEDCBBaCCcdGGHLMOPRRQPNNML",
  "FEEEDCBAabbDGHJKMNOOOOONMLKK",
  "FEEEECBACEDEGGHIMNNMMMMMKKJJ",
  "FFEEDCBACCCCDEGHIJJJLLLLJIIH",
  "GGFFEECAAAAAAACDEDCCDEFIHFFF",
  "HHGFFEDABBBBBABBBBCDCCDDDEFH",
  "GHGFEECAFFEFEDBBCCFHHHHFFHII",
  "GGGFECBBHHGGGECBGIJLKKJIGIJL",
];
const ROWS = BLOCKS.length;
const COLUMNS = BLOCKS[0].length;
const HIGHEST = 25;

// Early Boots colours, from low to high ground.
const SCALE = [
  [74, 29, 154],
  [160, 36, 164],
  [242, 75, 104],
  [255, 134, 56],
  [255, 216, 94],
];

/** The colour of a height. The two sides of a block get less light than its top. */
function colour(level: number, light: number) {
  const place = (level / HIGHEST) * (SCALE.length - 1);
  const low = Math.min(SCALE.length - 2, Math.floor(place));
  const mixed = SCALE[low].map((from, i) => Math.round((from + (SCALE[low + 1][i] - from) * (place - low)) * light));
  return `rgb(${mixed.join(" ")})`;
}

/** The letter at a place, after some quarter turns. */
function letterAt(x: number, y: number, turn: number) {
  if (turn === 0) return BLOCKS[y][x];
  if (turn === 1) return BLOCKS[x][COLUMNS - 1 - y];
  if (turn === 2) return BLOCKS[ROWS - 1 - y][COLUMNS - 1 - x];
  return BLOCKS[ROWS - 1 - x][y];
}

function draw(canvas: HTMLCanvasElement, turn: number) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { clientWidth: width, clientHeight: height } = canvas;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  context.scale(devicePixelRatio, devicePixelRatio);

  const [across, down] = turn % 2 ? [ROWS, COLUMNS] : [COLUMNS, ROWS];
  // Half the width of a block, half its depth, and the height of one level.
  const w = Math.min(width / (across + down + 4), (height - 24) / ((across + down) / 2 + 11.5));
  const h = w / 2;
  const rise = w * 0.42;
  const left = width / 2 - ((across - down) * w) / 2;
  const top = height - 24 - (across + down) * h - w;

  const face = (fill: string, points: [number, number][]) => {
    context.fillStyle = fill;
    context.beginPath();
    for (const [x, y] of points) context.lineTo(x, y);
    context.fill();
  };
  // From the back to the front, so closer blocks cover the ones behind them.
  for (let y = 0; y < down; y++) {
    for (let x = 0; x < across; x++) {
      const letter = letterAt(x, y, turn);
      const level = letter.toUpperCase().charCodeAt(0) - 65;
      const isOnRoute = letter !== letter.toUpperCase();
      const middle = left + (x - y) * w;
      const ground = top + (x + y) * h;
      const roof = ground - level * rise;
      const floor = ground + 2 * rise;
      face(colour(level, 0.62), [[middle - w, roof + h], [middle, roof + 2 * h], [middle, floor + 2 * h], [middle - w, floor + h]]);
      face(colour(level, 0.8), [[middle + w, roof + h], [middle, roof + 2 * h], [middle, floor + 2 * h], [middle + w, floor + h]]);
      face(isOnRoute ? "#ffffff" : colour(level, 1), [[middle, roof], [middle + w, roof + h], [middle, roof + 2 * h], [middle - w, roof + h]]);
    }
  }
}

/** One of the maps from Early Boots. The button turns it. */
export function HikeMap() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const element = canvas.current!;
    const redraw = () => draw(element, turn);
    redraw();
    window.addEventListener("resize", redraw);
    return () => window.removeEventListener("resize", redraw);
  }, [turn]);

  return (
    <div className="relative h-full bg-linear-to-b from-[#22093a] to-[#a63a72] text-white">
      <canvas
        ref={canvas}
        role="img"
        aria-label="3D map of the Hidden Oasis loop, with the route in white"
        className="absolute inset-0 size-full"
      />
      <div className="relative flex h-full items-end justify-between gap-3 p-4">
        <div>
          <p className="text-sm font-semibold">Hidden Oasis loop</p>
          <p className="text-xs">© OpenStreetMap, Copernicus</p>
        </div>
        <button
          type="button"
          onClick={() => setTurn((turn + 1) % 4)}
          className="shrink-0 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#22093a]"
        >
          Turn the map
        </button>
      </div>
    </div>
  );
}
