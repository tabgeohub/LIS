import { useEffect, useRef } from "react";
import {
  normalizePanelHelp,
  usePanelHelpState,
} from "hooks/zustand/ui/panelHelpState";

export function usePanelHelp(
  text: string | string[] | null | undefined
) {
  const idRef = useRef<number | null>(null);
  const textRef = useRef(text);
  textRef.current = text;
  const key = normalizePanelHelp(text).join("\n");

  useEffect(() => {
    const next = normalizePanelHelp(textRef.current);
    if (next.length === 0) {
      if (idRef.current != null) {
        usePanelHelpState.getState().remove(idRef.current);
        idRef.current = null;
      }
      return;
    }

    if (idRef.current == null) {
      idRef.current = usePanelHelpState.getState().push(next);
    } else {
      usePanelHelpState.getState().update(idRef.current, next);
    }

    return () => {
      if (idRef.current != null) {
        usePanelHelpState.getState().remove(idRef.current);
        idRef.current = null;
      }
    };
  }, [key]);
}
