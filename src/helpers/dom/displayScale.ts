const storageKey = "lis-display-scale";
const defaultScale = 100;
const scaleStep = 10;
export const minDisplayScale = 90;
export const maxDisplayScale = 150;

function readSavedScale() {
  try {
    const scale = Number(window.localStorage.getItem(storageKey));
    if (scale >= minDisplayScale && scale <= maxDisplayScale && scale % scaleStep === 0) {
      return scale;
    }
  } catch {
    // The current page can still use the preference when storage is unavailable.
  }
  return defaultScale;
}

let displayScale = readSavedScale();

export function getDisplayScale() {
  return displayScale;
}

export function applyDisplayScale() {
  const root = document.documentElement;
  root.style.fontSize = displayScale === defaultScale ? "" : `${displayScale}%`;
  root.toggleAttribute("data-lis-enlarged-ui", displayScale > defaultScale);
}

export function changeDisplayScale(direction: -1 | 1) {
  displayScale = Math.min(
    maxDisplayScale,
    Math.max(minDisplayScale, displayScale + direction * scaleStep)
  );
  applyDisplayScale();

  try {
    window.localStorage.setItem(storageKey, String(displayScale));
  } catch {
    // Keep the in-memory preference when storage is unavailable.
  }

  return displayScale;
}
