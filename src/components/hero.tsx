import { HeroScene } from "@/components/hero-scene";
import { HeroStage } from "@/components/hero-stage";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import { Button } from "@/design-system";

export function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <HeroStage scene={<HeroScene />}>
      <SiteHeader />
      <div className="hero-words">
        <div className="wrap">
          <h1 id="hero-brand" className="paper-title hero-name">
            <span className="block">{first}</span> <span className="block">{rest.join(" ")}</span>
          </h1>
          <p className="hero-role">{site.heroRole}</p>
          <p className="hero-support">{site.heroSupport}</p>
          <div className="hero-links">
            <Button href="#work" className="cut-sky">
              See my work
            </Button>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="text-link">
              <span className="link-underline">Read my resume</span>
            </a>
          </div>
        </div>
      </div>
    </HeroStage>
  );
}
