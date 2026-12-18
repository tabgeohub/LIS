import { afterEach, describe, expect, it, vi } from "vitest";
import { attachBottomPanelResizeListeners, beginBottomPanelDrag, type BottomPanelDragState } from "./bottomPanelResize";
import { resolveBottomPanelLayout } from "./bottomPanelSizing";

describe("bottom panel pointer resize", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("supports pointer cancellation and restores the previous selection style on cleanup", () => {
    const listeners = new Map<string, (event: PointerEvent) => void>();
    vi.stubGlobal("window", {
      addEventListener: (name: string, callback: (event: PointerEvent) => void) => listeners.set(name, callback),
      removeEventListener: (name: string) => listeners.delete(name),
    });
    const body = { style: { userSelect: "text" } };
    vi.stubGlobal("document", { body });
    const dragRef = { current: { dragging: false, pointerId: null, startY: 0, startTableHeight: 0, previousUserSelect: "" } as BottomPanelDragState };
    const layout = resolveBottomPanelLayout({ workspaceHeight: 747, openTable: true, panelFraction: 0.9 })!;
    const setPanelFraction = vi.fn();
    const cleanup = attachBottomPanelResizeListeners({ dragRef, layoutRef: { current: layout }, setPanelFraction });
    beginBottomPanelDrag({ dragRef, pointerId: 7, clientY: 100, tableHeight: layout.tableHeight });
    expect(body.style.userSelect).toBe("none");
    listeners.get("pointermove")!({ pointerId: 8, clientY: 110 } as PointerEvent);
    expect(setPanelFraction).not.toHaveBeenCalled();
    listeners.get("pointermove")!({ pointerId: 7, clientY: 110 } as PointerEvent);
    expect(setPanelFraction).toHaveBeenCalledWith(557 / 747);
    listeners.get("pointercancel")!({ pointerId: 7 } as PointerEvent);
    expect(dragRef.current.dragging).toBe(false);
    expect(body.style.userSelect).toBe("text");
    beginBottomPanelDrag({ dragRef, pointerId: 9, clientY: 100, tableHeight: layout.tableHeight });
    cleanup();
    expect(body.style.userSelect).toBe("text");
    expect(listeners.size).toBe(0);
  });
});
