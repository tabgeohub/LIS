import type { IconType } from "react-icons";
import {
  ribbonNewBadgeClass,
  ribbonToolBtnClass,
  ribbonToolIconClass,
  ribbonToolLabelClass,
} from "./ribbonStyles";
import {
  isDestructiveRibbonTool,
  lisIconRelativePathForId,
} from "./lisIconRegistry";
import LisIcon from "./LisIcon";
import { classNames } from "helpers/dom/classNames";
import { compactRibbonLabel } from "./ribbonCompactLabels";

export type RibbonToolItem = {
  id: string;
  label: string;
  compactLabel?: string;
  /** react-icons glyph kept as a fallback when no local SVG is registered. */
  icon?: IconType;
  iconSrc?: string;
  disabled?: boolean;
  loading?: boolean;
  new?: boolean;
};

/**
 * Ribbon tool button. Selected styling is for a tool that stays open.
 * One-shot actions omit aria-pressed.
 */
export default function RibbonToolBtn({
  item,
  selected,
  persistent = true,
  onClick,
  className,
}: {
  item: RibbonToolItem;
  selected: boolean;
  persistent?: boolean;
  onClick: () => void;
  className?: string;
}) {
  const disabled = Boolean(item.disabled);
  const danger = isDestructiveRibbonTool(item.id);
  const pressed = persistent && selected && !disabled;
  const Icon = item.icon;
  const compactLabel = item.compactLabel ?? compactRibbonLabel(item.id);
  const relativePath =
    item.iconSrc?.replace(/^\/tabs-icons\//, "") ??
    lisIconRelativePathForId(item.id);

  return (
    <button
      type="button"
      disabled={disabled}
      data-ribbon-action={item.id}
      data-ribbon-state={disabled ? "disabled" : pressed ? "selected" : "ready"}
      aria-busy={item.loading || undefined}
      title={item.label}
      aria-label={item.label}
      onClick={() => {
        if (disabled || item.loading) return;
        onClick();
      }}
      className={classNames(
        ribbonToolBtnClass({
          selected: pressed,
          disabled,
          danger,
          loading: item.loading,
        }),
        className
      )}
      {...(persistent ? { "aria-pressed": pressed } : {})}
    >
      {relativePath ? (
        <span className="lis-ribbon-icon-frame flex h-6 w-6 shrink-0 items-center justify-center">
          <LisIcon
            relativePath={relativePath}
            disabled={disabled}
            className={ribbonToolIconClass}
          />
        </span>
      ) : Icon ? (
        <Icon
          className={classNames(
            ribbonToolIconClass,
            disabled ? "text-shell-disabled" : "text-current"
          )}
          aria-hidden
        />
      ) : null}
      <span className={ribbonToolLabelClass} aria-hidden="true">
        {compactLabel && compactLabel !== item.label ? (
          <>
            <span className="lis-ribbon-label-full">{item.label}</span>
            <span className="lis-ribbon-label-short">{compactLabel}</span>
          </>
        ) : item.label}
      </span>
      {item.new ? <span className={ribbonNewBadgeClass}>new</span> : null}
    </button>
  );
}
