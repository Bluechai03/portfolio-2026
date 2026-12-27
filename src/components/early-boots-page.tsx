import Image from "next/image";
import { NotesSections } from "@/components/notes-sections";
import { PageShell } from "@/components/page-shell";
import { earlyBoots } from "@/content/early-boots";

export function EarlyBootsPage() {
  return (
    <PageShell
      navLabel="Work"
      navHref="/#work"
      eyebrow={earlyBoots.eyebrow}
      title={earlyBoots.title}
      support={earlyBoots.support}
      links={earlyBoots.links}
      sectionAriaLabel="Early Boots choices"
    >
      <ul className="animate-rise grid gap-6 md:grid-cols-2">
        {earlyBoots.screenshots.map((shot) => (
          <li key={shot.src}>
            <figure>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1600}
                height={1000}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full rounded-md border border-line"
              />
              <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <NotesSections sections={earlyBoots.sections} />
    </PageShell>
  );
}
