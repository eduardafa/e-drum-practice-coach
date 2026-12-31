/** The portfolio can show the app in a frame, and no other site can. */
import { expect, test } from "@playwright/test";

const APP = "https://e-drum-practice-coach.eduardafa.workers.dev";

for (const [site, allowed] of [
  ["https://eduardafranca.dev/", true],
  ["https://portfolio.eduardafa.workers.dev/", true],
  ["https://example.com/", false],
] as const) {
  test(`${site} ${allowed ? "can" : "can't"} show the app in a frame`, async ({ page, baseURL }) => {
    // Both sites use their real addresses, answered by this build and its real headers.
    await page.route(`${APP}/**`, async (route) => {
      const response = await page.request.get(`${baseURL}${new URL(route.request().url()).pathname}`);
      await route.fulfill({ response });
    });
    await page.route(site, (route) =>
      route.fulfill({ contentType: "text/html", body: `<iframe src="${APP}/" allow="midi; autoplay" width="1200" height="800"></iframe>` }),
    );
    const messages: string[] = [];
    page.on("console", (message) => messages.push(message.text()));
    await page.goto(site);
    const start = page.frameLocator("iframe").getByRole("button", { name: /^Start/ }).first();
    if (allowed) {
      await expect(start).toBeVisible();
    } else {
      await expect.poll(() => messages.join("\n")).toContain("frame-ancestors");
      await expect(start).toHaveCount(0);
    }
  });
}
