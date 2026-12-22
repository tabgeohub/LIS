import { describe, expect, it } from "vitest";
import {
  reuseSectionDividerClass,
  reuseSectionHeadingClass,
  reuseSectionListClass,
} from "./reuseStep2Chrome";

describe("reuse step 2 section chrome", () => {
  it("makes section headings readable at 16 px", () => {
    expect(reuseSectionHeadingClass).toContain("text-sm");
    expect(reuseSectionHeadingClass).toContain("font-semibold");
    expect(reuseSectionHeadingClass).not.toContain("text-[12px]");
    expect(reuseSectionHeadingClass).not.toContain("text-xs");
  });

  it("caps each list at about six name rows and scrolls inside", () => {
    expect(reuseSectionListClass).toContain("flight-plan-list");
    expect(reuseSectionListClass).toContain("max-h-72");
    expect(reuseSectionListClass).toContain("overflow-y-auto");
  });

  it("draws a divider between geometry and point sections", () => {
    expect(reuseSectionDividerClass).toContain("border-t");
    expect(reuseSectionDividerClass).toContain("border-border");
  });
});
