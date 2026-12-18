import { useEffect } from "react";
import { COMPACT_PANEL_FRACTION, EXPANDED_PANEL_FRACTION } from "./bottomPanelSizing";

export function observeBottomContainerSize(input: {
  element: HTMLDivElement;
  setSize: (size: { width: number; height: number }) => void;
}) {
  const observer = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;
    const { width, height } = entry.contentRect;
    input.setSize({ width, height });
  });
  observer.observe(input.element);
  return () => observer.disconnect();
}

export function useSyncPanelFraction(
  openAllTable: boolean,
  setPanelFraction: (fraction: number) => void,
  compactFraction = COMPACT_PANEL_FRACTION
) {
  useEffect(() => {
    setPanelFraction(openAllTable ? EXPANDED_PANEL_FRACTION : compactFraction);
  }, [openAllTable, setPanelFraction, compactFraction]);
}

export function useBottomContainerSize(input: {
  openTable: boolean;
  bottomContainerRef: React.RefObject<HTMLDivElement | null>;
  setBottomDimensions: (size: { width: number; height: number }) => void;
}) {
  useEffect(() => {
    if (!input.openTable) {
      input.setBottomDimensions({ width: 0, height: 0 });
      return;
    }
    const element = input.bottomContainerRef.current;
    if (!element) return;
    return observeBottomContainerSize({
      element,
      setSize: input.setBottomDimensions,
    });
  }, [input.openTable, input.bottomContainerRef, input.setBottomDimensions]);
}
