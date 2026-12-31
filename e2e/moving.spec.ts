import { expect, test } from "./fixtures";

const OLD = "https://e-drum-practice-coach.eduardafa.workers.dev";

for (const width of [320, 1440]) {
  test(`the old address points to the new one, ${width} pixels wide`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.route(`${OLD}/**`, async (route) => {
      const path = new URL(route.request().url()).pathname;
      if (path === "/api/me") return route.fulfill({ json: { user: null, providers: ["github", "google"] } });
      return route.fulfill({ response: await page.request.get(`${baseURL}${path}`) });
    });
    await page.goto(OLD);
    const notice = page.getByRole("note").filter({ hasText: "has moved" });
    await expect(notice.getByRole("link")).toHaveAttribute("href", "https://drums.eduardafranca.dev");
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/moving-${width}.png` });
  });
}

test("the new address shows no notice", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".topbar")).toBeVisible();
  await expect(page.getByText("has moved")).toHaveCount(0);
});
