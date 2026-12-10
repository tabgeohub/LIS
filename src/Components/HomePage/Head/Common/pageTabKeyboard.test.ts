import { describe, expect, it } from "vitest";
import { nextPageIndex } from "./pageTabKeyboard";

describe("page tab keyboard", () => {
  it("moves across the four tabs and wraps", () => {
    expect(nextPageIndex(0, "ArrowRight", 4)).toBe(1);
    expect(nextPageIndex(3, "ArrowRight", 4)).toBe(0);
    expect(nextPageIndex(0, "ArrowLeft", 4)).toBe(3);
    expect(nextPageIndex(2, "Home", 4)).toBe(0);
    expect(nextPageIndex(1, "End", 4)).toBe(3);
  });

  it("ignores keys that are not tab movement", () => {
    expect(nextPageIndex(1, "Enter", 4)).toBeNull();
    expect(nextPageIndex(1, "ArrowRight", 0)).toBeNull();
  });
});
