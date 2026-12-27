import { LinkRow } from "@/components/link-row";
import { ProjectPreview } from "@/components/project-previews";
import { site } from "@/content/site";
import { Badge } from "@/design-system";

export function Projects() {
  return (
    <section id="work" className="border-t border-line" aria-labelledby="work-heading">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-10 md:py-28">
        <div className="scroll-reveal mb-12 max-w-2xl md:mb-16">
          <h2
            id="work-heading"
            className="font-display text-3xl leading-tight font-semibold tracking-tight text-ink md:text-4xl"
          >
            What I&apos;m working on
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">
            {site.projectsIntro}
          </p>
        </div>

        <ul className="divide-y divide-line border-t border-line">
          {site.projects.map((project) => {
            return (
              <li key={project.title} className="scroll-reveal group">
                <div className="grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 md:py-14">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{project.status}</p>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
                      {project.description}
                    </p>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
                      <strong className="font-semibold text-muted">{project.madeBy.label}.</strong> {project.madeBy.role}
                    </p>
                    <ul aria-label={`${project.title} is built with`} className="mt-5 flex flex-wrap gap-2">
                      {project.builtWith.map((technology) => (
                        <li key={technology} className="flex">
                          <Badge>{technology}</Badge>
                        </li>
                      ))}
                    </ul>
                    <LinkRow links={project.links} about={project.title} className="mt-5 text-base" />
                  </div>
                  <figure className="project-preview h-56 overflow-hidden rounded-lg border border-line bg-bg-deep">
                    <figcaption className="sr-only">Live preview of {project.title}</figcaption>
                    <ProjectPreview name={project.preview} />
                  </figure>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
