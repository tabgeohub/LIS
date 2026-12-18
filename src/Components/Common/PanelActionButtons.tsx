import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import {
  resolveWizardButtonClass,
  type WizardButtonVariant,
} from "Components/Common/Wizard/resolveWizardButtonClass";

export type PanelAction = {
  label: string;
  onClick: (event?: React.MouseEvent) => void;
  variant?: WizardButtonVariant;
  iconPath?: string;
};

function actionTone(action: PanelAction): "primary" | "secondary" | "danger" {
  const resolved = resolveWizardButtonClass(action);
  if (action.variant === "danger" || resolved === "danger-button") return "danger";
  if (action.variant === "primary" || resolved === "primary-button") return "primary";
  return "secondary";
}

function lightButtonClass(action: PanelAction, fullWidth: boolean) {
  const tone = actionTone(action);
  return [
    "panel-action",
    tone === "primary"
      ? "panel-action--primary"
      : tone === "danger"
        ? "panel-action--danger"
        : "",
    fullWidth ? "w-full" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function linkButtonClass(action: PanelAction) {
  const tone = actionTone(action);
  return `panel-action-link panel-action-link--${tone}`;
}

/**
 * Compact action row for panel/popup clusters.
 * Light = outlined chips; link = text links for dense list rows.
 */
export default function PanelActionButtons({
  actions,
  className,
  appearance = "default",
  layout = "inline",
}: {
  actions: PanelAction[];
  className?: string;
  appearance?: "default" | "light" | "link";
  layout?: "inline" | "stack";
}) {
  const resolvedClassName =
    className ??
    (layout === "stack"
      ? "mt-lis-section flex flex-col gap-1.5"
      : "mt-lis-section flex flex-wrap gap-lis-row");

  return (
    <div className={resolvedClassName}>
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={(event) => action.onClick(event)}
          className={
            appearance === "link"
              ? linkButtonClass(action)
              : appearance === "light"
                ? lightButtonClass(action, layout === "stack")
                : `${resolveWizardButtonClass(action)}${layout === "stack" ? " w-full" : ""}`
          }
        >
          {action.iconPath ? (
            <LisIcon
              relativePath={action.iconPath}
              className={appearance === "link" ? "h-3.5 w-3.5" : "h-4 w-4"}
            />
          ) : null}
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  );
}
