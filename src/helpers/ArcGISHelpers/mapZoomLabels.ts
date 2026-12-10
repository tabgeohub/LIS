export const MAP_ZOOM_LABELS = ["Inzoomen", "Uitzoomen"] as const;

type ZoomButtonLike = {
  title: string;
  setAttribute: (name: string, value: string) => void;
};

export function applyZoomButtonLabels(buttons: ZoomButtonLike[]) {
  buttons.forEach((button, index) => {
    const label = MAP_ZOOM_LABELS[index];
    if (!label) return;
    button.title = label;
    button.setAttribute("aria-label", label);
  });
}

export function labelZoomButtonsIn(root: ParentNode | null) {
  if (!root) return;
  const buttons = Array.from(
    root.querySelectorAll(".esri-zoom .esri-widget--button")
  ).filter((node): node is HTMLElement => node instanceof HTMLElement);
  applyZoomButtonLabels(buttons);
}
