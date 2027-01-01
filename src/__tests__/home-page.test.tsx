import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, within } from "@testing-library/react";
import Home from "@/app/page";
import { site } from "@/content/site";

// Unmount after each test, so React has no work left when the test window closes.
afterEach(cleanup);

describe("home page", () => {
  it("has a section for every nav link", () => {
    const { container } = render(<Home />);
    for (const { href, label } of site.nav) {
      const id = href.replace("#", "");
      expect(container.querySelector(`#${id}`), `${label} → ${href}`).not.toBeNull();
    }
  });

  it("links every project, and says which ones are still in progress", () => {
    const { container } = render(<Home />);
    const work = container.querySelector("#work")!;
    for (const project of site.projects) {
      const section = within(work as HTMLElement).getByRole("region", { name: project.title });
      const label = within(section).queryByText("In progress");
      if (project.status === "Live") expect(label, project.title).toBeNull();
      else expect(label, project.title).not.toBeNull();
      for (const link of project.links) {
        const anchor = work.querySelector(`a[href="${link.href}"]`);
        expect(anchor, link.label).not.toBeNull();
      }
    }
  });

  it("links to email, LinkedIn and GitHub in the contact section", () => {
    const { container } = render(<Home />);
    const contact = container.querySelector("#contact")!;
    expect(contact.querySelector(`a[href="mailto:${site.email}"]`)).not.toBeNull();
    expect(contact.querySelector(`a[href="${site.linkedin}"]`)).not.toBeNull();
    expect(contact.querySelector(`a[href="${site.github}"]`)).not.toBeNull();
  });
});
