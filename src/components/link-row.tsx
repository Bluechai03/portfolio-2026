import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

type LinkItem = { readonly label: string; readonly href: string };

type LinkRowProps = {
  links: readonly LinkItem[];
  /** Read out after each label, for pages where the same label appears more than once. */
  about?: string;
  className?: string;
};

function isInternal(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

/** The site's one style for links that stand on their own. An arrow marks the ones that leave this site. */
export function LinkRow({ links, about, className = "text-base" }: LinkRowProps) {
  if (links.length === 0) return null;
  const linkClass = "inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-deep";

  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {links.map(({ label, href }) => {
        const text = (
          <>
            <span className="link-underline">{label}</span>
            {about && <span className="sr-only">: {about}</span>}
          </>
        );
        return (
          <li key={href}>
            {isInternal(href) ? (
              <Link href={href} className={linkClass}>
                {text}
              </Link>
            ) : (
              <a href={href} className={linkClass}>
                {text}
                <ArrowUpRightIcon size={16} aria-hidden="true" />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
