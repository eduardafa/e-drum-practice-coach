/** The staff is drawn at one size and scaled to the room it has. */
import { chooseExercise, expect, test } from "./fixtures";

test("an exercise's staff grows and shrinks with the window", async ({ page }) => {
  await page.goto("/");
  await chooseExercise(page, "First steps", "Hi-hat and snare");
  const staff = page.locator(".notation-score svg").first();
  const width = async () => (await staff.boundingBox())?.width ?? 0;
  // One bar is drawn 482 wide.
  await expect.poll(width).toBeGreaterThan(700);
  await page.setViewportSize({ width: 390, height: 800 });
  await expect.poll(width).toBeLessThan(390);
  expect(await width()).toBeGreaterThan(300);
});
