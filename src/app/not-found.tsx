import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { notFound, site } from "@/content/site";
import { Button } from "@/design-system";

export const metadata: Metadata = { title: `${notFound.title} | ${site.name}` };

export default function NotFound() {
  return (
    <PageShell
      color="teal"
      navLabel="Work"
      navHref="/#work"
      title={notFound.title}
      support={notFound.support}
      sectionAriaLabel="Where to go next"
    >
      <Button href="/" variant="dark">{notFound.action}</Button>
    </PageShell>
  );
}
