import Link from "next/link";
import { buildNotes } from "@/content/build-notes";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-line text-ink"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
        <div>
          <h2
            id="contact-heading"
            className="font-display max-w-[14ch] text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
          >
            {site.contactHeading}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            {site.contactSupport}
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <a
            href={`mailto:${site.email}`}
            className="link-underline font-display text-lg font-semibold tracking-tight"
          >
            {site.email}
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-ink-soft hover:text-ink"
            >
              Resume
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-ink-soft hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-ink-soft hover:text-ink"
            >
              GitHub
            </a>
          </div>
          <Link href={buildNotes.path} className="link-underline self-start text-sm text-ink-soft hover:text-ink md:self-end">
            {buildNotes.title}
          </Link>
        </div>
      </div>
    </footer>
  );
}
