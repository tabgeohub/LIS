import {
  resolveWizardButtonClass,
  type WizardButtonConfig,
} from "./resolveWizardButtonClass";

export type { WizardButtonConfig, WizardButtonVariant } from "./resolveWizardButtonClass";

type WizardButtonBarProps = {
  buttons: WizardButtonConfig[];
  className?: string;
};

function renderButtons(buttons: WizardButtonConfig[]) {
  return buttons.map((button) => (
    <button
      key={button.label}
      type="button"
      className={`${resolveWizardButtonClass(button)}${
        button.align === "start" ||
        button.label.trim().toLowerCase() === "vorige"
          ? " mr-auto"
          : ""
      }`}
      disabled={button.disabled}
      onClick={button.onClick}
    >
      {button.label}
    </button>
  ));
}

export default function WizardButtonBar({
  buttons,
  className = "flex justify-end gap-x-2",
}: WizardButtonBarProps) {
  const visibleButtons = buttons.filter((button) => !button.hidden);

  if (visibleButtons.length === 0) {
    return null;
  }

  if (!className) {
    return <>{renderButtons(visibleButtons)}</>;
  }

  return <div className={className}>{renderButtons(visibleButtons)}</div>;
}
