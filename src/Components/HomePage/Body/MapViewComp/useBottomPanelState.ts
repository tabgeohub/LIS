import { useRef, useState } from "react";
import type { BottomPanelDragState } from "./bottomPanelResize";
import { COMPACT_PANEL_FRACTION, EXPANDED_PANEL_FRACTION } from "./bottomPanelSizing";

export function useBottomPanelState(openAllTable: boolean) {
  const bottomContainerRef = useRef<HTMLDivElement | null>(null);
  const [bottomDimensions, setBottomDimensions] = useState({
    width: 0,
    height: 0,
  });
  const [panelFraction, setPanelFraction] = useState(openAllTable ? EXPANDED_PANEL_FRACTION : COMPACT_PANEL_FRACTION);
  const dragRef = useRef<BottomPanelDragState>({
    dragging: false,
    startY: 0,
    startTableHeight: 0,
    pointerId: null,
    previousUserSelect: "",
  });
  return {
    bottomContainerRef,
    bottomDimensions,
    setBottomDimensions,
    panelFraction,
    setPanelFraction,
    dragRef,
  };
}
