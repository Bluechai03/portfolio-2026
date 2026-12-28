import Link from "next/link";
import { CopyEmail } from "@/components/copy-email";
import { Backdrop, CutEdge, Sheet, Standing } from "@/components/paper/cut-paper";
import { Lit } from "@/components/paper/lit";
import { buildNotes } from "@/content/build-notes";
import { site } from "@/content/site";

const profiles = [
  { label: "Resume", href: site.resume },
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
];

export function SiteFooter() {
  return (
    <Lit as="footer" id="contact" className="site-footer" aria-labelledby="contact-heading">
      <CutEdge color="var(--brick)" cut="b" />
      <div className="wrap">
        <h2 id="contact-heading" className="paper-title talk" aria-label={site.contactHeading}>
          {[...site.contactHeading].map((letter, i) =>
            letter === " " ? " " : <span key={i} aria-hidden="true">{letter}</span>,
          )}
        </h2>
        <p>{site.contactSupport}</p>
        <div className="email">
          <a href={`mailto:${site.email}`}>
            <span className="link-underline">{site.email}</span>
          </a>
          <CopyEmail email={site.email} />
        </div>
        <ul className="footer-links">
          {profiles.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
                <span className="link-underline">{label}</span>
              </a>
            </li>
          ))}
          <li>
            <Link href={buildNotes.path} className="text-link">
              <span className="link-underline">{buildNotes.title}</span>
            </Link>
          </li>
        </ul>
      </div>
      <Backdrop height={290} className="footer-scene">
        <Sheet edge="M0 150C220 90 380 190 620 140S1060 60 1440 150" color="var(--brick-far)" bottom={300} />
        <Standing shape="palm" x={380} y={158} scale={0.8} color="var(--brick-dark)" />
        <Standing shape="tent" x={960} y={116} scale={0.8} color="var(--paper)" />
        <Standing shape="palm" x={1050} y={112} scale={0.75} color="var(--brick-dark)" />
        <Sheet edge="M0 222C260 262 520 190 800 226S1240 262 1440 212" color="var(--ground)" bottom={300} />
      </Backdrop>
    </Lit>
  );
}
