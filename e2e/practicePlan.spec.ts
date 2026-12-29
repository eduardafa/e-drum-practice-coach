/** Today's practice: the time left counts down, and starts over with each block. */
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

/** The time left, in seconds. */
async function timeLeft(page: Page): Promise<number> {
  const [minutes, seconds] = ((await page.locator(".plan-banner-time").textContent()) ?? "").split(":").map(Number);
  return (minutes ?? NaN) * 60 + (seconds ?? NaN);
}

test("the countdown runs, and a new block starts full", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Today's practice" }).click();
  await page.getByRole("button", { name: "Start plan" }).click();
  await expect(page.locator(".plan-banner-head")).toContainText("1 of");
  const first = await timeLeft(page);
  await expect.poll(() => timeLeft(page)).toBeLessThanOrEqual(first - 2);

  await page.getByRole("button", { name: "Skip" }).click();
  await expect(page.locator(".plan-banner-head")).toContainText("2 of");
  // Whole minutes at the start of a block, and never more than that.
  expect((await timeLeft(page)) % 60).toBe(0);
});
