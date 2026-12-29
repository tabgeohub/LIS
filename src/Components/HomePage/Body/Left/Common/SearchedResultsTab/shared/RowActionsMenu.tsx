import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { placeRowMenu, rowMenuWidth, type RowMenuPlacement } from "./placeRowMenu";

/**
 * Menu for one result row. It is fixed to the viewport so the scrolling list
 * cannot clip it, and closes when its row can move out from under it.
 */
export default function RowActionsMenu({
  trigger,
  onClose,
  children,
}: {
  /** The "Meer acties" button inside the row. */
  trigger: HTMLElement;
  onClose: () => void;
  children: ReactNode;
}) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState<RowMenuPlacement>();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useLayoutEffect(() => {
    const menu = menuRef.current;
    const row = trigger.closest(".flight-plan-card");
    const panel = trigger.closest(".flight-plan-list");
    if (!menu || !row || !panel) return;

    const panelRect = panel.getBoundingClientRect();
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    // Text wraps by width, so set it before measuring the height.
    menu.style.width = `${rowMenuWidth(panelRect.width, viewport.width)}px`;
    setPlacement(
      placeRowMenu({
        row: row.getBoundingClientRect(),
        panel: panelRect,
        viewport,
        contentHeight: menu.scrollHeight + menu.offsetHeight - menu.clientHeight,
      })
    );
  }, [trigger]);

  const placed = placement !== undefined;

  useEffect(() => {
    if (!placed) return;
    menuRef.current
      ?.querySelector<HTMLButtonElement>("button:not(:disabled)")
      ?.focus({ preventScroll: true });
  }, [placed, trigger]);

  useEffect(() => {
    const isInside = (target: EventTarget | null) =>
      target instanceof Node &&
      (menuRef.current?.contains(target) || trigger.contains(target));
    const close = () => closeRef.current();

    const handlePointerDown = (event: MouseEvent) => {
      if (!isInside(event.target)) close();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      trigger.focus();
    };
    const handleScroll = (event: Event) => {
      const menu = menuRef.current;
      if (!(event.target instanceof Node && menu?.contains(event.target))) close();
    };

    const panel = trigger.closest(".flight-plan-list");
    const width = panel?.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => {
      if (panel?.getBoundingClientRect().width !== width) close();
    });
    if (panel) observer.observe(panel);

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", close);
    return () => {
      observer.disconnect();
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", close);
    };
  }, [trigger]);

  return (
    <div
      ref={menuRef}
      className="thin-scrollbar fixed z-50 overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation"
      style={placement ?? { top: 0, left: 0, opacity: 0 }}
      onClick={(event) => event.stopPropagation()}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next) && next !== trigger) {
          closeRef.current();
        }
      }}
    >
      {children}
    </div>
  );
}
