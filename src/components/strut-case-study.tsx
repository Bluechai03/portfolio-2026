import Image from "next/image";
import { LinkRow } from "@/components/link-row";
import { PageArticle } from "@/components/page-article";
import { PageShell } from "@/components/page-shell";
import { SharedCountdown } from "@/components/shared-countdown";
import { Badge } from "@/design-system";
import { strutCaseStudy as study } from "@/content/strut-case-study";

function Bullets({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-xl leading-snug font-bold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="border-l-4 border-accent pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StrutCaseStudy() {
  return (
    <PageShell
      color="ground"
      navLabel="Work"
      navHref="/#work"
      logo="strut"
      eyebrow={study.eyebrow}
      title={study.title}
      support={study.support}
      links={study.links}
      sectionAriaLabel="Strut case study"
    >
      <figure>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-6">
          {study.screenshots.map((shot) => (
            <li key={shot.src} className="min-w-0">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={780}
                height={1520}
                className="photo"
              />
              <p className="mt-5 text-base text-muted">{shot.caption}</p>
            </li>
          ))}
        </ul>
        <figcaption className="mt-6 text-base text-muted">{study.screenshotNote}</figcaption>
      </figure>

      {study.sections.map((section) => (
        <PageArticle
          key={section.id}
          id={section.id}
          title={section.title}
          note={
            "status" in section && (
              <div className="mt-3">
                <Badge>{section.status}</Badge>
              </div>
            )
          }
        >
          <div className="space-y-8">
            {"intro" in section && <p>{section.intro}</p>}
            {"paragraphs" in section &&
              section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {"items" in section && (
              <ul className="space-y-8">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <h3 className="text-xl leading-snug font-bold">{item.title}</h3>
                    <p className="mt-2">{item.body}</p>
                    {"links" in item && <LinkRow links={item.links} className="mt-1" />}
                  </li>
                ))}
              </ul>
            )}
            {"how" in section && <SharedCountdown how={section.how} />}
            {"works" in section && <Bullets title="Working now" items={section.works} />}
            {"next" in section && <Bullets title="Still to do" items={section.next} />}
            {"links" in section && <LinkRow links={section.links} />}
          </div>
        </PageArticle>
      ))}

      <footer className="border-t-2 border-line pt-10">
        <p className="text-muted">Numbers on this page were true on {study.asOf}.</p>
      </footer>
    </PageShell>
  );
}
