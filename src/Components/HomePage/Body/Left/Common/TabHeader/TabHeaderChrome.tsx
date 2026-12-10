import {
  panelCloseButtonClass,
  panelSectionHeaderClass,
  panelSectionTitleClass,
} from "../leftPanelStyles";

export function TabHeaderChrome({
  visible,
  title,
  onClose,
}: {
  visible: boolean;
  title: string | undefined;
  onClose: () => void;
}) {
  return (
    <div>
      {visible && (
        <div className={panelSectionHeaderClass}>
          <h4 className={panelSectionTitleClass}>{title}</h4>
          <button
            type="button"
            onClick={onClose}
            className={panelCloseButtonClass}
            aria-label="Paneel sluiten"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
