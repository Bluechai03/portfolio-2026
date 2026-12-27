import { site } from "@/content/site";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-line"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1fr_1.2fr] md:gap-16 md:px-10 md:py-28">
        <div className="scroll-reveal">
          <h2
            id="experience-heading"
            className="font-display max-w-[16ch] text-3xl leading-tight font-semibold tracking-tight text-ink md:text-4xl"
          >
            {site.experience.headline}
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-soft">
            {site.experience.intro}
          </p>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex font-semibold text-accent hover:text-accent-deep"
          >
            <span className="link-underline">See my resume</span>
          </a>
        </div>

        <ul className="scroll-reveal space-y-8">
          {site.experience.items.map((item) => (
            <li key={item.title}>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-ink-soft">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
