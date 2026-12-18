import { useEffect } from "react";
import { attachBottomPanelResizeListeners } from "./bottomPanelResize";
import type { useBottomPanelState } from "./useBottomPanelState";
import type { BottomPanelLayout } from "./bottomPanelSizing";

export function useBottomPanelDragListeners(input: {
  dragRef: ReturnType<typeof useBottomPanelState>["dragRef"];
  layoutRef: { current: BottomPanelLayout | null };
  setPanelFraction: (fraction: number) => void;
}) {
  useEffect(
    () =>
      attachBottomPanelResizeListeners({
        dragRef: input.dragRef,
        layoutRef: input.layoutRef,
        setPanelFraction: input.setPanelFraction,
      }),
    [input.dragRef, input.layoutRef, input.setPanelFraction]
  );
}
