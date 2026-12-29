import { describe, expect, it, vi } from "vitest";
import { restoreFotoFocus } from "./restoreFotoFocus";

const target = () => ({ focus: vi.fn() });

function panelWith(photos: ReturnType<typeof target>[]) {
  return { ...target(), querySelectorAll: () => photos };
}

const restore = (input: {
  panel: ReturnType<typeof panelWith>;
  trigger: { isConnected: boolean } | null;
  activeIndex?: number;
}) =>
  restoreFotoFocus({
    panel: input.panel as never,
    trigger: input.trigger as never,
    activeIndex: input.activeIndex ?? 0,
  });

describe("restoreFotoFocus", () => {
  it("leaves focus alone while the opening photo still exists", () => {
    const photos = [target(), target()];
    const panel = panelWith(photos);

    restore({ panel, trigger: { isConnected: true } });

    [panel, ...photos].forEach((item) => expect(item.focus).not.toHaveBeenCalled());
  });

  it("moves focus to the shown photo when the opening photo was deleted", () => {
    const photos = [target(), target()];

    restore({ panel: panelWith(photos), trigger: { isConnected: false }, activeIndex: 1 });

    expect(photos[1].focus).toHaveBeenCalledOnce();
    expect(photos[0].focus).not.toHaveBeenCalled();
  });

  it("reports where focus went, so a following delete can move it again", () => {
    const photos = [target()];
    const panel = panelWith(photos);

    expect(restore({ panel, trigger: { isConnected: false } })).toBe(photos[0]);
    expect(restore({ panel: panelWith([]), trigger: null })).toBeNull();
  });

  it("moves focus to the panel when the last photo was deleted", () => {
    const panel = panelWith([]);

    restore({ panel, trigger: { isConnected: false } });

    expect(panel.focus).toHaveBeenCalledOnce();
  });

  it("does nothing when the viewer was opened from the map", () => {
    const panel = panelWith([]);

    restore({ panel, trigger: null });

    expect(panel.focus).not.toHaveBeenCalled();
  });
});
