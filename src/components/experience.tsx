import type { ComponentType } from "react";
import { CutEdge } from "@/components/paper/cut-paper";
import { Lit } from "@/components/paper/lit";
import { LiveArt, PagesArt, PlaneArt, ReleaseArt, ServerArt } from "@/components/role-art";
import { site } from "@/content/site";

type Art = (typeof site.experience.items)[number]["art"];

const ART: Record<Art, ComponentType> = {
  release: ReleaseArt,
  server: ServerArt,
  pages: PagesArt,
  live: LiveArt,
  plane: PlaneArt,
};

export function Experience() {
  return (
    <Lit id="experience" className="experience" aria-labelledby="experience-heading">
      <CutEdge color="var(--teal)" cut="b" />
      <div className="wrap">
        <h2 id="experience-heading" className="paper-title paper-title-medium">{site.experience.headline}</h2>
        <p>{site.experience.intro}</p>
        <p className="current-role">
          <strong>{site.experience.role}</strong>
          <span>{site.experience.dates}</span>
        </p>
        <ul className="role-sheets">
          {site.experience.items.map((item) => {
            const Drawing = ART[item.art];
            return (
              <li key={item.title} className="role-sheet rise">
                {/* The drawing comes first on the sheet but last for a screen reader. */}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="role-art">
                  <Drawing />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Lit>
  );
}
