import { site } from "../src/content/site";
import { expect, test } from "./fixtures";

test.describe("home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the name and the sections a visitor looks for", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText(site.name.split(" ")[0]);
    for (const id of ["work", "experience", "about", "contact"]) {
      await expect(page.locator(`#${id}-heading`)).toBeVisible();
    }
  });

  test("lists every project with its technologies and links", async ({ page }) => {
    for (const project of site.projects) {
      await expect(page.getByRole("heading", { name: project.title })).toBeVisible();
      await expect(
        page.getByRole("list", { name: `${project.title} is built with` }).getByRole("listitem"),
      ).toHaveText(project.builtWith);
      for (const link of project.links) {
        await expect(page.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
      }
    }
  });

  test("header links go to their sections", async ({ page }) => {
    for (const item of site.nav) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: item.label }).click();
      await expect(page).toHaveURL(new RegExp(`${item.href}$`));
      await expect(page.locator(item.href)).toBeInViewport();
    }
  });

  test("opens the Strut case study from the work section", async ({ page }) => {
    await page.getByRole("link", { name: "Read the case study" }).click();
    await expect(page).toHaveURL(/\/work\/interval-walking-timer$/);
    await expect(page.getByRole("heading", { level: 1, name: "Strut" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Walk with friends" })).toBeVisible();
    // Every screenshot actually loaded.
    for (const image of await page.getByRole("img").all()) {
      await expect(image).toHaveJSProperty("complete", true);
      expect(await image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  });

  test("shows every header link without a menu, and nothing hangs off the side", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const item of site.nav) {
      await expect(nav.getByRole("link", { name: item.label })).toBeInViewport({ ratio: 1 });
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });

  test("has the contact and profile links, and a resume that downloads", async ({ page, request }) => {
    for (const [label, href] of [
      ["LinkedIn", site.linkedin],
      ["GitHub", site.github],
      ["Resume", site.resume],
    ] as const) {
      await expect(page.getByRole("link", { name: label }).first()).toHaveAttribute("href", href);
    }
    await expect(page.locator(`a[href="mailto:${site.email}"]`).first()).toBeAttached();
    const resume = await request.get(site.resume);
    expect(resume.status()).toBe(200);
    expect(resume.headers()["content-type"]).toContain("pdf");
  });
});
