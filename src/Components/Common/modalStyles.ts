/** Shared modal / dialog chrome — iOS FinishConfirmationDialog family. */

export const modalOverlayClass =
  "fixed inset-0 z-[1000] w-screen overflow-y-auto bg-overlay";

export const modalPanelBaseClass =
  "rounded-panel border border-border bg-white shadow-jubilation duration-theme ease-theme data-[closed]:scale-95 data-[closed]:opacity-0";

/** Default padded dialog panel (title + body laid out by the caller). */
export const modalPanelDefaultClass = `${modalPanelBaseClass} w-full max-h-[90vh] max-w-md p-6`;

/**
 * Host panel for ConfirmModalChrome (chrome supplies its own padding).
 * Pass as Modal `className` for confirm / tool dialogs.
 */
export const modalPanelChromeHostClass = `${modalPanelBaseClass} relative w-full max-w-md overflow-hidden`;

export const modalPanelChromeHostWideClass = `${modalPanelBaseClass} relative w-full max-w-xl overflow-hidden`;
