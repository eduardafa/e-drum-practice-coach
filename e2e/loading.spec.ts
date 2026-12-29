/** While the app's code is on its way, the page says so instead of staying blank. */
import type { Route } from "@playwright/test";
import { expect, test } from "./fixtures";

for (const [what, file] of [
  ["first script", /\/assets\/index-[^/]*\.js$/],
  ["app itself", /\/assets\/App-[^/]*\.js$/],
] as const) {
  test(`a slow load of the ${what} shows "Loading…" until the app is there`, async ({ page }) => {
    const held: Route[] = [];
    await page.route(file, (route) => void held.push(route));
    await page.goto("/", { waitUntil: "commit" });
    const loading = page.getByText("Loading…", { exact: true });
    await expect(loading).toBeVisible();
    expect(held).toHaveLength(1);

    await held[0]?.continue();
    await expect(page.getByRole("button", { name: "Choose an exercise" })).toBeVisible();
    await expect(loading).toHaveCount(0);
  });
}
