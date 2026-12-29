import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { initialPointState, usePopUpState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { buildSelectedPointDetails } from "./selectedPointDetailsData";
import { pointActionIcons } from "Components/Common/pointActionIcons";
import { SelectedPointActions } from "./SelectedPointActions";
import { SelectedPointDetailsList } from "./SelectedPointDetailsList";
import { FiMapPin } from "react-icons/fi";
import {
  panelBodyClass,
  panelCloseButtonClass,
  panelSectionHeaderClass,
  panelSectionTitleClass,
} from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export default function SelectedPointDetails() {
  const logAction = useLogAction();
  const organizations = useConstSelectOptions("organisaties");
  const activities = useConstSelectOptions("activiteiten");
  const { setClickedPointId, clickedPoint, setClickedPoint } = usePopUpState();
  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const content = useContent();
  const labels = content.bottomSection.editPointTabs;
  const selectAction =
    (options: {
      tab: Parameters<typeof setSelectedBottomTab>[0];
      message: string;
    }) =>
    () => {
      setSelectedBottomTab(options.tab);
      logAction({ message: options.message, step: "Selected point details" });
    };
  const actions = [
    {
      label: labels.editPoint,
      variant: "secondary" as const,
      iconPath: pointActionIcons.edit,
      onClick: selectAction({
        tab: "editSelectedPoint",
        message: "User clicked 'Aandachtspunt wijzigen' button",
      }),
    },
    {
      label: labels.deletePoint,
      variant: "danger" as const,
      iconPath: pointActionIcons.delete,
      onClick: selectAction({
        tab: "deletePoint",
        message: "User clicked 'Delete point' button",
      }),
    },
    {
      label: labels.viewObservations,
      variant: "secondary" as const,
      iconPath: pointActionIcons.observations,
      onClick: selectAction({
        tab: "viewPlans",
        message: "User clicked 'View plans' button",
      }),
    },
    {
      label: labels.addToPlan,
      variant: "primary" as const,
      iconPath: pointActionIcons.addToPlan,
      onClick: selectAction({
        tab: "addToPlan",
        message: "User clicked 'Add to plan' button",
      }),
    },
  ];
  const handleClose = () => {
    setSelectedBottomTab("Kaartlagenlijst");
    setSelectedTab("none");
    setClickedPointId(0);
    setClickedPoint(initialPointState);
    logAction({
      message: "User clicked close icon",
      step: "Selected point details",
    });
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-shell-ribbon">
      <div className={panelSectionHeaderClass}>
        <h4 className={panelSectionTitleClass}>Beschrijving</h4>
        <button
          type="button"
          onClick={handleClose}
          className={panelCloseButtonClass}
          aria-label="Paneel sluiten"
        >
          ×
        </button>
      </div>

      <div className={`min-h-0 flex-1 overflow-y-auto thin-scrollbar ${panelBodyClass}`}>
        <div className="flex min-w-0 items-center gap-3 rounded-card border border-shell-border bg-white p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary-muted text-primary"><FiMapPin className="size-5" aria-hidden /></span>
          <span className="min-w-0 break-words text-sm font-semibold text-shell-text">{clickedPoint.omschrijving || "Aandachtspunt"}</span>
        </div>
        <SelectedPointActions actions={actions} />
        <div className="rounded-card border border-shell-border bg-white p-3">
        <p className="text-sm font-semibold text-shell-text">{labels.details}</p>
        <SelectedPointDetailsList
          details={buildSelectedPointDetails({
            point: clickedPoint,
            activities,
            organizations,
          })}
        />
        </div>
      </div>
    </div>
  );
}
