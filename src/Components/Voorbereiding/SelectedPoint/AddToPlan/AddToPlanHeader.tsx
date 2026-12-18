import { PanelHelpButton } from "Components/HomePage/Body/Left/Common/PanelHelp/PanelHelpButton";
import {
  panelCloseButtonClass,
  panelSectionHeaderClass,
  panelSectionTitleClass,
} from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export function AddToPlanHeader(props: { onClose: () => void }) {
  return (
    <div className={panelSectionHeaderClass}>
      <PanelHelpButton />
      <h4 className={panelSectionTitleClass}>Aandachtspunt toevoegen</h4>
      <button
        type="button"
        onClick={props.onClose}
        className={panelCloseButtonClass}
        aria-label="Paneel sluiten"
      >
        ×
      </button>
    </div>
  );
}
