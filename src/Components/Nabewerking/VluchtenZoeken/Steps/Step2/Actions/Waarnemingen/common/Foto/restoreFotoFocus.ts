/** Marks the buttons that can take focus back when the viewer closes. */
export const FOTO_OPEN_SELECTOR = "[data-foto-open]";

/**
 * The dialog returns focus to the button that opened it. When that photo was
 * deleted, move focus to the shown photo, or to the panel if none are left.
 * Returns the element that now holds the return position.
 */
export function restoreFotoFocus(input: {
  panel: HTMLElement | null;
  trigger: HTMLElement | null;
  activeIndex: number;
}): HTMLElement | null {
  if (!input.panel || !input.trigger || input.trigger.isConnected) {
    return input.trigger;
  }
  const photos = input.panel.querySelectorAll<HTMLElement>(FOTO_OPEN_SELECTOR);
  const target = photos[input.activeIndex] ?? input.panel;
  target.focus();
  return target;
}
