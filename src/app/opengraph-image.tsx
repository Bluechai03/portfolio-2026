import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { CITY, MOUNTAINS, STANDING } from "@/lib/paper/scene";

// The preview has no roads, so its ground can roll.
const DUNES = "M0 452C150 408 262 398 420 432S700 488 868 420S1180 340 1440 424";
const OASIS = "M0 520C150 540 300 468 500 498S860 560 1040 508S1300 470 1440 506";
const FRONT = "M0 562C240 590 430 552 640 566S1100 596 1440 552";

export const alt = `${site.name} | ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const sheet = (edge: string, color: string) =>
  `<path d="${edge}V600H0Z" fill="#2a1038" opacity=".2" transform="translate(-10 -9)"/><path d="${edge}V600H0Z" fill="${color}"/>`;
const palm = (x: number, y: number, scale: number) =>
  `<path d="${STANDING.palm.join("")}" fill="#1c5a66" transform="translate(${x} ${y}) scale(${scale})"/>`;

const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="240 -110 1200 630" width="1200" height="630">
  <circle cx="930" cy="130" r="150" fill="#fff3da" opacity=".25"/>
  <circle cx="930" cy="130" r="98" fill="#fff3da"/>
  <path d="${CITY}" fill="#94b5cc"/>
  ${sheet(MOUNTAINS, "#f47b5f")}
  ${sheet(DUNES, "#f0a531")}
  ${palm(1010, 398, 0.72)}${palm(1068, 390, 0.52)}
  <path d="${STANDING.tent.join("")}" fill="#fff3da" transform="translate(1190 392) scale(.8)"/>
  ${sheet(OASIS, "#2f8a80")}
  ${palm(1292, 500, 1)}
  ${sheet(FRONT, "#3b1c4c")}
</svg>`;

/** The preview image people see when they share a link: the hero in daylight. */
export default async function OpengraphImage() {
  // The font holds only the letters in this image. Dela Gothic One, SIL Open Font License.
  const font = await readFile(join(process.cwd(), "src/assets/dela-gothic-one-preview.ttf"));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "40px 64px", color: "#3b1c4c", background: "#aadbec", fontFamily: "Dela" }}>
        <img alt="" src={`data:image/svg+xml;base64,${Buffer.from(scene).toString("base64")}`} width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 0.98 }}>
          {site.name.split(" ").map((word) => (
            <div key={word}>{word}</div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 24 }}>{site.heroRole}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Dela", data: font }] },
  );
}
