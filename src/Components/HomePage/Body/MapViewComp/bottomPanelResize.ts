import { fractionForTableHeight, type BottomPanelLayout } from "./bottomPanelSizing";

export type BottomPanelDragState = {
  dragging: boolean;
  pointerId: number | null;
  startY: number;
  startTableHeight: number;
  previousUserSelect: string;
};

export function fractionFromDrag(input: {
  startY: number;
  startTableHeight: number;
  clientY: number;
  layout: BottomPanelLayout;
}): number {
  return fractionForTableHeight(input.startTableHeight + input.startY - input.clientY, input.layout);
}

export function beginBottomPanelDrag(input: {
  dragRef: { current: BottomPanelDragState };
  pointerId: number;
  clientY: number;
  tableHeight: number;
}) {
  const drag = input.dragRef.current;
  if (drag.dragging) return;
  drag.dragging = true;
  drag.pointerId = input.pointerId;
  drag.startY = input.clientY;
  drag.startTableHeight = input.tableHeight;
  drag.previousUserSelect = document.body.style.userSelect;
  document.body.style.userSelect = "none";
}

export function endBottomPanelDrag(dragRef: { current: BottomPanelDragState }) {
  const drag = dragRef.current;
  if (!drag.dragging) return;
  drag.dragging = false;
  drag.pointerId = null;
  document.body.style.userSelect = drag.previousUserSelect;
}

export function attachBottomPanelResizeListeners(input: {
  dragRef: { current: BottomPanelDragState };
  layoutRef: { current: BottomPanelLayout | null };
  setPanelFraction: (fraction: number) => void;
}) {
  const onMove = (event: PointerEvent) => {
    const drag = input.dragRef.current;
    const layout = input.layoutRef.current;
    if (!drag.dragging || drag.pointerId !== event.pointerId || !layout) return;
    input.setPanelFraction(fractionFromDrag({
      startY: drag.startY,
      startTableHeight: drag.startTableHeight,
      clientY: event.clientY,
      layout,
    }));
  };
  const onEnd = (event: PointerEvent) => {
    if (input.dragRef.current.pointerId === event.pointerId) endBottomPanelDrag(input.dragRef);
  };
  const onBlur = () => endBottomPanelDrag(input.dragRef);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onEnd);
  window.addEventListener("pointercancel", onEnd);
  window.addEventListener("blur", onBlur);
  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onEnd);
    window.removeEventListener("pointercancel", onEnd);
    window.removeEventListener("blur", onBlur);
    endBottomPanelDrag(input.dragRef);
  };
}
