import { useMapViewState } from "hooks/zustand/ui";
import { usePopUpState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { usePointsStore } from "hooks/features";
import { useFetchInitialFeatures } from "hooks/features/useFetchInitialFeatures";
import { FiAlertTriangle } from "react-icons/fi";
import { useContent } from "hooks/useContent";
import { useUpdateData } from "api-hooks/mutations";
import { useAuth } from "hooks/zustand/ui";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { panelCloseButtonClass, panelSectionHeaderClass, panelSectionTitleClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export default function DeletePoint() {
  const logAction = useLogAction();
  const content = useContent();
  const labels = content.voorbereiding.selectedPoint.deletePoint;

  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { user } = useAuth();
  const { clickedPointId, clickedPoint } = usePopUpState();
  const { points } = usePointsStore();
  const { fetchInitialFeatures } = useFetchInitialFeatures();
  const { mapView } = useMapViewState();
  const { update, loading } = useUpdateData(`/points/${clickedPointId}/status`);

  function closePanel() {
    setSelectedTab("none");
    setSelectedBottomTab("Kaartlagenlijst");
  }

  function handleSubmit() {
    if (!mapView) return;

    update({
      data: { id: clickedPointId, status: "inactief" },
      onSuccess: () => {
        fetchInitialFeatures(user?.role);
        setSelectedBottomTab("viewSelectedPointDetails");
      },
    });

    logAction({
      message: "User clicked 'Delete' button to delete a point",
      step: "Delete point",
      newData: {
        point: points.find((p) => p.id !== clickedPointId),
      },
    });
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className={panelSectionHeaderClass}>
        <h4 className={panelSectionTitleClass}>{labels.title}</h4>
        <button
          type="button"
          className={panelCloseButtonClass}
          aria-label="Paneel sluiten"
          onClick={() => {
            closePanel();
            logAction({
              message: "User clicked close icon ",
              step: "Delete point",
            });
          }}
        >
          ×
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
        <div className="flex items-start gap-3 rounded-card border border-shell-danger-border bg-white p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-md bg-danger/10 text-shell-danger"><FiAlertTriangle className="size-5" aria-hidden /></span>
          <div className="min-w-0 space-y-1">
            {clickedPoint.omschrijving && <p className="break-words text-sm font-semibold text-shell-text">{clickedPoint.omschrijving}</p>}
            <p className="text-sm leading-6 text-shell-label">{labels.confirm}</p>
          </div>
        </div>
      </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-shell-border bg-white p-3">
          <button type="button" onClick={handleSubmit} disabled={loading} className="danger-button">
            {labels.delete}
          </button>

          <button
            type="button"
            onClick={() => {
              closePanel();
              logAction({
                message: "User clicked 'Cancel' button",
                step: "Delete point",
              });
            }}
            className="quiet-button"
          >
            {labels.cancel}
          </button>
        </div>
      <WizardLoadingOverlay show={loading} message={labels.loading} />
    </div>
  );
}
