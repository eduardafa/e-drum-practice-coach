import { describe, expect, it } from "vitest";
import { movingAdvice } from "./moving";

describe("moving to the new address", () => {
  it("asks a signed-out drummer with history to sign in on the old address first", () => {
    expect(movingAdvice("signed-out", "off", 3)).toContain("sign in here first");
  });

  it("only says the history can be left once it's synced", () => {
    expect(movingAdvice("signed-in", "synced", 3)).toContain("is synced");
    for (const state of ["off", "syncing", "offline", "error"] as const) {
      expect(movingAdvice("signed-in", state, 3)).toContain("hasn't finished syncing");
    }
    expect(movingAdvice("signed-in", "full", 3)).toContain("will stay on this address");
  });

  it("doesn't mention history when there is none", () => {
    expect(movingAdvice("signed-out", "off", 0)).not.toContain("history");
  });
});
