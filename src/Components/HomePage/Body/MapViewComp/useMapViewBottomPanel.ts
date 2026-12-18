import { useEffect, useRef } from "react";
import useMapSectionHeight from "./useMapSectionHeight";
import { useBottomContainerSize, useSyncPanelFraction } from "./bottomPanelEffects";
import { beginBottomPanelDrag, endBottomPanelDrag } from "./bottomPanelResize";
import { useBottomPanelState } from "./useBottomPanelState";
import { useBottomPanelDragListeners } from "./useBottomPanelDragListeners";
import { fractionForTableHeight, resolveBottomPanelLayout } from "./bottomPanelSizing";

export function useMapViewBottomPanel(input: {
  openTable: boolean;
  openAllTable: boolean;
  compactFraction?: number;
}) {
  const s = useBottomPanelState(input.openAllTable);
  const height = useMapSectionHeight();
  const layout = resolveBottomPanelLayout({
    workspaceHeight: height.containerHeight,
    openTable: input.openTable,
    panelFraction: s.panelFraction,
  });
  const layoutRef = useRef(layout);
  layoutRef.current = input.openTable ? layout : null;
  useSyncPanelFraction(input.openAllTable, s.setPanelFraction, input.compactFraction);
  useBottomPanelDragListeners({
    dragRef: s.dragRef,
    layoutRef,
    setPanelFraction: s.setPanelFraction,
  });
  useBottomContainerSize({
    openTable: input.openTable,
    bottomContainerRef: s.bottomContainerRef,
    setBottomDimensions: s.setBottomDimensions,
  });
  useEffect(() => {
    if (!input.openTable) endBottomPanelDrag(s.dragRef);
  }, [input.openTable, s.dragRef]);
  return {
    ...s,
    ...height,
    layout,
    tableHeight: layout ? `${layout.tableHeight}px` : `${s.panelFraction * 100}%`,
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      if (!layout || e.button !== 0 || !e.isPrimary) return;
      e.preventDefault();
      beginBottomPanelDrag({
        dragRef: s.dragRef,
        pointerId: e.pointerId,
        clientY: e.clientY,
        tableHeight: layout.tableHeight,
      });
    },
    onSeparatorKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!layout) return;
      const step = e.shiftKey ? 50 : 10;
      const target = e.key === "ArrowUp" ? layout.tableHeight + step
        : e.key === "ArrowDown" ? layout.tableHeight - step
        : e.key === "Home" ? layout.minTableHeight
        : e.key === "End" ? layout.maxTableHeight
        : null;
      if (target === null) return;
      e.preventDefault();
      s.setPanelFraction(fractionForTableHeight(target, layout));
    },
  };
}
