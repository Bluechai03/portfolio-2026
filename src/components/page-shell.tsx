import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { LinkRow } from "@/components/link-row";
import { Backdrop, Sheet, Standing } from "@/components/paper/cut-paper";
import { Lit } from "@/components/paper/lit";
import { ProjectLogo, type LogoName } from "@/components/project-logo";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/content/site";

// Each page opens on its own sheet of paper. A project keeps the color it has on the home page.
const PAGE_COLORS = {
  ground: { page: "var(--ground)", words: "var(--paper)", hill: "var(--ridge-near)", palm: "var(--leaf)" },
  accent: { page: "var(--accent)", words: "var(--ground)", hill: "var(--coral)", palm: "var(--teal)" },
  teal: { page: "var(--teal)", words: "var(--paper)", hill: "var(--leaf)", palm: "var(--ground)" },
} as const;

type PageShellProps = {
  color: keyof typeof PAGE_COLORS;
  navLabel: string;
  navHref: string;
  logo?: LogoName;
  eyebrow?: string;
  title: string;
  support: string;
  links?: readonly { readonly label: string; readonly href: string }[];
  sectionAriaLabel: string;
  children: ReactNode;
};

export function PageShell({
  color,
  navLabel,
  navHref,
  logo,
  eyebrow,
  title,
  support,
  links = [],
  sectionAriaLabel,
  children,
}: PageShellProps) {
  const { page, words, hill, palm } = PAGE_COLORS[color];

  return (
    <>
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Lit as="div" className="page-header" style={{ "--page": page, color: words } as CSSProperties}>
          <nav className="wrap site-nav" aria-label="Primary">
            <Link href="/" className="mr-auto">{site.name}</Link>
            <Link href={navHref}>{navLabel}</Link>
            <Link href="/">Back home</Link>
          </nav>
          <div className="wrap pt-10 pb-6 md:pt-16">
            {logo && <ProjectLogo name={logo} />}
            {eyebrow && <p className="mb-3 font-bold">{eyebrow}</p>}
            <h1 className="paper-title">{title}</h1>
            <p className="mt-7 max-w-xl text-xl leading-normal font-medium">{support}</p>
            <LinkRow links={links} className="mt-4" />
          </div>
          <div className="page-hills" aria-hidden="true">
            <Backdrop height={200}>
              <Sheet edge="M0 96C180 40 340 120 560 80S920 10 1120 66S1340 120 1440 84" color={hill} bottom={220} />
              <Standing shape="palm" x={1128} y={72} scale={0.5} color={palm} />
              <Standing shape="palm" x={1178} y={84} scale={0.38} color={palm} />
              <Sheet edge="M0 150C200 120 420 178 640 142S1080 104 1440 156" color="var(--paper)" bottom={220} />
            </Backdrop>
          </div>
        </Lit>

        <Lit aria-label={sectionAriaLabel} className="wrap space-y-16 pt-8 pb-32 md:space-y-20 md:pb-44">
          {children}
        </Lit>
      </main>
      <SiteFooter />
    </>
  );
}
