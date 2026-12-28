import { CutEdge } from "@/components/paper/cut-paper";
import { Lit } from "@/components/paper/lit";
import { site } from "@/content/site";

export function About() {
  return (
    <Lit id="about" className="about" aria-labelledby="about-heading">
      <CutEdge color="var(--paper)" />
      <div className="wrap two-columns">
        <h2 id="about-heading" className="paper-title paper-title-medium">{site.about.headline}</h2>
        <div className="about-words">
          {site.about.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Lit>
  );
}
