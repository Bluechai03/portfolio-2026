import { Choices, type Choice } from "@/components/choices";
import { LinkRow } from "@/components/link-row";
import { PageArticle } from "@/components/page-article";

type Section = {
  readonly id: string;
  readonly title: string;
  readonly paragraphs?: readonly string[];
  readonly items?: readonly Choice[];
  readonly links?: readonly { readonly label: string; readonly href: string }[];
};

/** The text sections shared by the build notes and the Early Boots page. */
export function NotesSections({ sections }: { sections: readonly Section[] }) {
  return sections.map((section) => (
    <PageArticle key={section.id} id={section.id} title={section.title}>
      <div className="space-y-6">
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.items && <Choices items={section.items} />}
        {section.links && <LinkRow links={section.links} />}
      </div>
    </PageArticle>
  ));
}
