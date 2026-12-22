import { describe, expect, it } from "vitest";
import { isNameOnlyDensity } from "./featureCardDensity";

describe("feature card density", () => {
  it("defaults to full metadata unless name density is set", () => {
    expect(isNameOnlyDensity(undefined)).toBe(false);
    expect(isNameOnlyDensity("full")).toBe(false);
    expect(isNameOnlyDensity("name")).toBe(true);
  });
});
