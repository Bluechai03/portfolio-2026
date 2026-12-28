import { NotesSections } from "@/components/notes-sections";
import { PageShell } from "@/components/page-shell";
import { buildNotes } from "@/content/build-notes";

export function BuildNotesPage() {
  return (
    <PageShell
      color="teal"
      navLabel="Playground"
      navHref="/playground"
      title={buildNotes.title}
      support={buildNotes.support}
      sectionAriaLabel="Build notes sections"
    >
      <NotesSections sections={buildNotes.sections} />
    </PageShell>
  );
}
