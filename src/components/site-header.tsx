import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="wrap site-nav" aria-label="Primary">
        {site.nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
