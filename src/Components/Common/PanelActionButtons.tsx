import {
  resolveWizardButtonClass,
  type WizardButtonVariant,
} from "Components/Common/Wizard/resolveWizardButtonClass";

export type PanelAction = {
  label: string;
  onClick: (event?: React.MouseEvent) => void;
  variant?: WizardButtonVariant;
};

/**
 * Compact iOS-style action row for panel/popup clusters
 * (replaces blue text-link “A - B - C” patterns).
 */
export default function PanelActionButtons({
  actions,
  className = "mt-lis-section flex flex-wrap gap-lis-row",
}: {
  actions: PanelAction[];
  className?: string;
}) {
  return (
    <div className={className}>
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={(event) => action.onClick(event)}
          className={resolveWizardButtonClass(action)}
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}
