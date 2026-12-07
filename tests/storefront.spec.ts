import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
});
test("bag quantities, reload persistence, removal, and prototype checkout", async ({
  page,
}) => {
  await page
    .locator(".moth-feature")
    .getByRole("button", { name: "Add to bag" })
    .click();
  await page
    .getByRole("button", { name: "Open shopping bag, 1 items" })
    .click();
  const bag = page.getByRole("dialog", { name: "Shopping bag", exact: true });
  await bag.getByRole("button", { name: "Increase Moth quantity" }).click();
  await expect(bag.locator(".bag-summary strong")).toHaveText("$48.00");
  await page.reload();
  await page
    .getByRole("button", { name: "Open shopping bag, 2 items" })
    .click();
  await bag.getByRole("button", { name: "Continue to checkout" }).click();
  await expect(
    page.getByRole("dialog", { name: "Your little wonders are waiting" }),
  ).toContainText("orders and payments aren’t available");
  await page.keyboard.press("Escape");
  await expect(bag).toBeVisible();
  await bag.getByRole("button", { name: "Remove Moth collection" }).click();
  await expect(bag).toContainText("A little room for wonder.");
});
test("moth and beetle discoveries save to the journal", async ({ page }) => {
  const mystery = page.locator("#mystery");
  for (const category of ["Moth", "Beetle"]) {
    await mystery
      .getByRole("button", { name: `${category} collection`, exact: true })
      .click();
    await mystery
      .getByRole("button", { name: "Open your blind box", exact: true })
      .click();
    await expect(mystery.locator(".reveal-card")).toBeVisible();
    const name = await mystery.locator(".reveal-card h3").innerText();
    await mystery
      .getByRole("button", { name: "Add to my collection", exact: true })
      .click();
    await expect(
      mystery.getByRole("button", { name: "Saved to your journal" }),
    ).toBeDisabled();
    await expect(page.locator(".total-progress>span")).toContainText(
      category === "Moth" ? "1" : "2",
    );
    await page
      .locator("#journal")
      .getByRole("button", { name: new RegExp(`^${category} collection`) })
      .click();
    await expect(
      page.getByRole("button", { name: `View collected ${name}`, exact: true }),
    ).toBeVisible();
  }
  await page.reload();
  await expect(page.locator(".total-progress>span")).toHaveText("2 / 11");
});
test("combined filters, educational cards, and keyboard dismissal", async ({
  page,
}) => {
  const guide = page.locator("#discover");
  await guide.getByRole("button", { name: "Beetles", exact: true }).click();
  await guide
    .getByRole("combobox", { name: "Filter by habitat" })
    .selectOption("Wetland");
  await expect(guide.locator(".specimen")).toHaveCount(1);
  await guide.locator(".specimen").click();
  const card = page.getByRole("dialog", { name: "Tansy Beetle species card" });
  await expect(card).toContainText("River Ouse");
  await expect(
    card.getByRole("link", { name: "Read the nature reference" }),
  ).toHaveAttribute("href", /buglife.org.uk/);
  await page.keyboard.press("Escape");
  await expect(card).not.toBeVisible();
  await expect(guide.locator(".specimen")).toBeFocused();
  await guide.getByRole("button", { name: "Moths", exact: true }).click();
  await expect(guide).toContainText("No little wonders in this habitat yet.");
  await guide.getByRole("button", { name: "Show all species" }).click();
  await expect(guide.locator(".specimen")).toHaveCount(11);
});
test("layout, local images, console, and navigation", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    await page
      .locator("img")
      .evaluateAll((images) =>
        images.every(
          (i) =>
            (i as HTMLImageElement).complete &&
            (i as HTMLImageElement).naturalWidth > 0,
        ),
      ),
  ).toBe(true);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Toggle navigation" }).click();
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Discover", exact: true })
      .click();
    await expect(page.getByRole("navigation")).not.toBeVisible();
    await expect(page).toHaveURL(/#discover$/);
  }
  expect(errors).toEqual([]);
  await page.screenshot({
    path: `test-results/${testInfo.project.name}-page.png`,
    fullPage: true,
  });
});
