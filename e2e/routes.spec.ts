import { expect, test } from "./fixtures";

for (const path of ["/how-its-built", "/playground", "/work/interval-walking-timer", "/work/early-boots"]) {
  test(`${path} loads`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test(`${path} ends with a way to get in touch`, async ({ page }) => {
    await page.goto(path);
    const contact = page.locator("#contact");
    await expect(contact.locator('a[href^="mailto:"]')).toBeVisible();
    await expect(contact.getByRole("link", { name: "Resume" })).toBeVisible();
  });
}

test("the case study links to the app at the top", async ({ page }) => {
  await page.goto("/work/interval-walking-timer");
  await expect(page.getByRole("link", { name: "Open the app" })).toBeInViewport();
});

test("the Early Boots page shows the first version beside the current one", async ({ page }) => {
  await page.goto("/work/early-boots");
  for (const image of await page.getByRole("figure").getByRole("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.getByText("What I turned down:").first()).toBeVisible();
});

test("every page links to the build notes", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").getByRole("link", { name: "How this site is built" }).click();
  await expect(page).toHaveURL(/\/how-its-built$/);
});

test("the old design system address leads to the build notes", async ({ page }) => {
  await page.goto("/system");
  await expect(page).toHaveURL(/\/how-its-built$/);
  await expect(page.getByRole("heading", { level: 1, name: "How this site is built" })).toBeVisible();
});

test("the build notes show what was turned down and link to their evidence", async ({ page }) => {
  await page.goto("/how-its-built");
  for (const name of ["What it runs on", "How it's checked", "Decisions, and what I turned down", "What I left out"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  await expect(page.getByText("What I turned down:").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "The full decision log" })).toHaveAttribute("href", /decisions\.md$/);
});
