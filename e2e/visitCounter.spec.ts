import { expect, test } from "@playwright/test";

const COUNTER = "https://static.cloudflareinsights.com/beacon.min.js/v1";

for (const [script, allowed] of [
  [COUNTER, true],
  ["https://example.com/other.js", false],
] as const) {
  test(`${new URL(script).host} ${allowed ? "can" : "can't"} run a script in the app`, async ({ page }) => {
    await page.route(script, (route) => route.fulfill({ contentType: "text/javascript", body: "document.title = 'it ran'" }));
    await page.goto("/privacy");
    const result = await page.evaluate(
      (src) =>
        new Promise<string>((resolve) => {
          const tag = Object.assign(document.createElement("script"), { src });
          tag.addEventListener("load", () => resolve("ran"));
          tag.addEventListener("error", () => resolve("blocked"));
          document.head.append(tag);
        }),
      script,
    );
    expect(result).toBe(allowed ? "ran" : "blocked");
  });
}
