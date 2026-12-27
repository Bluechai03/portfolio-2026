import { Choices, type Choice } from "@/components/choices";
import { LinkRow } from "@/components/link-row";

type Section = {
  readonly id: string;
  readonly title: string;
  readonly paragraphs?: readonly string[];
  readonly items?: readonly Choice[];
  readonly links?: readonly { readonly label: string; readonly href: string }[];
};

/** Sections with the heading beside the text, shared by the build notes and the Early Boots page. */
export function NotesSections({ sections }: { sections: readonly Section[] }) {
  return sections.map((section) => (
    <article key={section.id} id={section.id} className="animate-rise border-t border-line pt-10">
      <div className="grid gap-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-12">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{section.title}</h2>
        <div className="max-w-xl space-y-6">
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-ink-soft">
              {paragraph}
            </p>
          ))}
          {section.items && <Choices items={section.items} />}
          {section.links && <LinkRow links={section.links} className="text-sm" />}
        </div>
      </div>
    </article>
  ));
}
