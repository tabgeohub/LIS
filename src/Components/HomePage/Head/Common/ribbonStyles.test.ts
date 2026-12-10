import { describe, expect, it } from "vitest";
import { ribbonScrollClass, ribbonToolBtnClass } from "./ribbonStyles";

describe("ribbon tool states", () => {
  it("keeps the ribbon horizontally scrollable", () => {
    expect(ribbonScrollClass).toContain("overflow-x-auto");
    expect(ribbonScrollClass).not.toContain("overflow-x-hidden");
  });

  it("does not show a disabled tool as selected", () => {
    const className = ribbonToolBtnClass({
      selected: true,
      disabled: true,
      danger: true,
    });
    expect(className).toContain("cursor-not-allowed");
    expect(className).not.toContain("bg-shell-selected");
    expect(className).not.toContain("border-shell-danger-border");
  });

  it("uses a persistent selected style and a destructive style", () => {
    const selected = ribbonToolBtnClass({ selected: true });
    expect(selected).toContain("bg-shell-selected");
    expect(selected).toContain("border-primary");
    expect(selected).toContain("focus-visible:outline");

    const danger = ribbonToolBtnClass({ selected: false, danger: true });
    expect(danger).toContain("text-shell-danger");
    expect(danger).not.toContain("bg-shell-selected");
  });

  it("sizes a tool to its label instead of clipping it", () => {
    const className = ribbonToolBtnClass({ selected: false });
    expect(className).toContain("w-max");
    expect(className).toContain("min-w-[88px]");
    expect(className).not.toContain("line-clamp");
    expect(className).not.toContain("w-[100px]");
  });

  it("exposes a loading cursor without enabling the tool", () => {
    const className = ribbonToolBtnClass({ selected: false, loading: true });
    expect(className).toContain("cursor-progress");
  });
});
