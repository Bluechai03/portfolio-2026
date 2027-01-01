import Image from "next/image";
import { HikeMap } from "@/components/hike-map";
import { LinkRow } from "@/components/link-row";
import { Backdrop, CutEdge, Sheet, Standing } from "@/components/paper/cut-paper";
import { Lit } from "@/components/paper/lit";
import { ProjectLogo } from "@/components/project-logo";
import { StrutTimer, StrutWalk, StrutWalker } from "@/components/strut-walk";
import { site } from "@/content/site";
import { Badge, Button } from "@/design-system";

const [strut, earlyBoots, andagain] = site.projects;

const RIDGE_HEIGHT = 300;
const FAR_RIDGE = "M0 170C180 110 340 190 560 150S920 70 1120 130S1340 190 1440 150";
const NEAR_RIDGE = "M0 222C200 190 420 250 640 212S1080 170 1440 226";

type Project = (typeof site.projects)[number];

function ProjectWords({ project, variant }: { project: Project; variant: "primary" | "dark" }) {
  const [open, ...more] = project.links;
  return (
    <>
      <p>{project.description}</p>
      <p>
        <strong>{project.myPart.lead}</strong> {project.myPart.rest}
      </p>
      <div className="built-with">
        <span aria-hidden="true">Built with</span>
        <ul aria-label={`${project.title} is built with`}>
          {project.builtWith.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
      <div className="link-line">
        <Button href={open.href} variant={variant}>{open.label}</Button>
        <LinkRow links={more} about={project.title} />
      </div>
    </>
  );
}

function Strut() {
  return (
    <Lit className="strut" aria-labelledby="work-heading">
      <StrutWalk>
        <div className="wrap two-columns">
          <div>
            <ProjectLogo name="strut" />
            <h2 id="work-heading" className="paper-title">{strut.title}</h2>
            <ProjectWords project={strut} variant="primary" />
          </div>
          <StrutTimer />
        </div>
        <div className="ridge" aria-hidden="true">
          <Backdrop height={RIDGE_HEIGHT}>
            <Sheet edge={FAR_RIDGE} color="var(--ridge-far)" bottom={290} />
            <Standing shape="palm" x={180} y={148} scale={0.7} color="var(--leaf)" />
            <Standing shape="palm" x={1250} y={158} scale={0.8} color="var(--leaf)" />
            <Sheet edge={NEAR_RIDGE} color="var(--ridge-near)" bottom={310} />
          </Backdrop>
          <StrutWalker road={NEAR_RIDGE} height={RIDGE_HEIGHT} />
        </div>
      </StrutWalk>
    </Lit>
  );
}

function EarlyBoots() {
  return (
    <Lit className="boots" aria-labelledby="boots-heading">
      <CutEdge color="var(--accent)" />
      <div className="wrap two-columns">
        <div className="boots-words">
          <ProjectLogo name="early-boots" />
          <h2 id="boots-heading" className="paper-title">{earlyBoots.title}</h2>
          <ProjectWords project={earlyBoots} variant="dark" />
        </div>
        <HikeMap />
      </div>
    </Lit>
  );
}

function Andagain() {
  return (
    <Lit className="andagain" aria-labelledby="andagain-heading">
      <CutEdge color="var(--paper)" cut="b" />
      <div className="wrap two-columns">
        <div>
          <ProjectLogo name="andagain" />
          <div className="title-line">
            <h2 id="andagain-heading" className="paper-title">{andagain.title}</h2>
            <Badge>{andagain.status}</Badge>
          </div>
          <ProjectWords project={andagain} variant="dark" />
        </div>
        <div className="app-phone">
          <Image
            src="/work/andagain/practice.webp"
            width={780}
            height={1328}
            sizes="320px"
            alt="Practicing in Andagain: a video of a dancer facing the camera with both arms out and two others dancing behind, mirrored at half speed, with one 8-count repeating between two yellow handles"
          />
        </div>
      </div>
    </Lit>
  );
}

export function Projects() {
  return (
    <div id="work">
      <Strut />
      <EarlyBoots />
      <Andagain />
    </div>
  );
}
