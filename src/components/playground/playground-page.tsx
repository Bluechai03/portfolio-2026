import { playground } from "@/content/playground";
import { PageArticle } from "@/components/page-article";
import { PageShell } from "@/components/page-shell";
import { SoftPress } from "@/components/playground/soft-press";
import { FocusPath } from "@/components/playground/focus-path";
import { QuietReveal } from "@/components/playground/quiet-reveal";
import { ConfirmToast } from "@/components/playground/confirm-toast";

const demos = {
  "soft-press": SoftPress,
  "focus-path": FocusPath,
  reveal: QuietReveal,
  "confirm-toast": ConfirmToast,
} as const;

export function PlaygroundPage() {
  return (
    <PageShell
      color="teal"
      navLabel="Build notes"
      navHref="/how-its-built"
      title={playground.title}
      support={playground.support}
      sectionAriaLabel="Playground demos"
    >
      {playground.demos.map((demo) => {
        const Demo = demos[demo.id];
        return (
          <PageArticle key={demo.id} id={demo.id} title={demo.title} note={<p className="mt-3">{demo.note}</p>}>
            <Demo />
          </PageArticle>
        );
      })}
    </PageShell>
  );
}
