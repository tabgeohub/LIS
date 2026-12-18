import { useEffect, useId, useRef, useState } from "react";
import { FiInfo } from "react-icons/fi";
import {
  currentPanelHelp,
  usePanelHelpState,
} from "hooks/zustand/ui/panelHelpState";

export function PanelHelpButton({
  className = "absolute left-2 top-1/2 z-30 -translate-y-1/2",
}: {
  className?: string;
}) {
  const sentences = usePanelHelpState((state) => currentPanelHelp(state.entries));
  const popupId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (sentences.length === 0) {
      setOpen(false);
      setPinned(false);
    }
  }, [sentences.length]);

  useEffect(() => {
    if (!open) return;

    const close = () => {
      setOpen(false);
      setPinned(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  if (sentences.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className={className}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinned) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-label="Uitleg"
        aria-expanded={open}
        aria-controls={popupId}
        className="flex h-8 w-8 items-center justify-center rounded-control text-text-muted transition-colors duration-theme hover:bg-primary-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        onFocus={() => setOpen(true)}
        onBlur={(event) => {
          if (pinned) return;
          if (!rootRef.current?.contains(event.relatedTarget as Node)) {
            setOpen(false);
          }
        }}
        onClick={() => {
          if (pinned) {
            setPinned(false);
            setOpen(false);
            return;
          }
          setPinned(true);
          setOpen(true);
        }}
      >
        <FiInfo className="h-4 w-4" aria-hidden />
      </button>

      {open && (
        <div
          id={popupId}
          role="tooltip"
          className="absolute left-0 top-full z-30 mt-1 w-[min(280px,calc(100vw-2rem))] rounded-control border border-border bg-white p-2 text-left text-[12px] leading-relaxed text-text shadow-jubilation"
        >
          {sentences.map((sentence) => (
            <p key={sentence} className="[&+p]:mt-1.5">
              {sentence}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
