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
  await expect(page.getByText("What I didn't go with:").first()).toBeVisible();
});

test("every page links to the build notes", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").getByRole("link", { name: "How I built this site" }).click();
  await expect(page).toHaveURL(/\/how-its-built$/);
});

test("the old design system address leads to the build notes", async ({ page }) => {
  await page.goto("/system");
  await expect(page).toHaveURL(/\/how-its-built$/);
  await expect(page.getByRole("heading", { level: 1, name: "How I built this site" })).toBeVisible();
});

test("the build notes show what was turned down and link to their evidence", async ({ page }) => {
  await page.goto("/how-its-built");
  for (const name of ["How I made it", "How I chose the design", "How it's tested", "What I left out"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  await expect(page.getByText("What I didn't go with:").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "The full decision log" })).toHaveAttribute("href", /decisions\.md$/);
});

test("a wrong address gets a page of its own, with a way home", async ({ page, problems }) => {
  const response = await page.goto("/nothing-here");
  expect(response?.status()).toBe(404);
  // The browser reports the 404 itself. Take out that one message, and anything else still fails the test.
  expect(problems.splice(0)).toEqual(["console: Failed to load resource: the server responded with a status of 404 (Not Found)"]);
  await expect(page.getByRole("heading", { level: 1, name: "This page isn't here" })).toBeVisible();
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
});
