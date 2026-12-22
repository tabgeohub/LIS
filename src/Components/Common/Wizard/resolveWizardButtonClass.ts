export type WizardButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "quiet";

export type WizardButtonConfig = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  hidden?: boolean;
  /** Optional override; otherwise inferred from Dutch/English label. */
  variant?: WizardButtonVariant;
  /** Push this button to the start of a space-between / justify-end footer. */
  align?: "start";
};

export type WizardButtonClassName =
  | "primary-button"
  | "secondary-button"
  | "danger-button"
  | "quiet-button";

/** Map wizard button intent → shared CSS class (iOS primary/secondary/danger/quiet). */
export function resolveWizardButtonClass(button: {
  label: string;
  variant?: WizardButtonVariant;
}): WizardButtonClassName {
  if (button.variant === "primary") return "primary-button";
  if (button.variant === "danger") return "danger-button";
  if (button.variant === "secondary") return "secondary-button";
  if (button.variant === "quiet") return "quiet-button";

  const label = button.label.trim().toLowerCase();

  if (/verwijder|delete|uitlog|ontkoppel/.test(label)) return "danger-button";

  // Cancel/dismiss stays visually quiet so it does not compete with CTAs
  if (/annuleer|cancel/.test(label)) return "quiet-button";

  // Forward / commit actions — not cancel/back
  if (
    /volgende|opslaan|save|wijzig|filteren|bevestig|toevoegen|aanmaken|\bja\b|herstel|zoeken|doorgaan|toepassen|uitvoeren|starten|exporteer|update punt/.test(
      label
    )
  ) {
    return "primary-button";
  }

  return "secondary-button";
}
