import { useMapViewState } from "hooks/zustand/ui";
import { FiAlertTriangle } from "react-icons/fi";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { usePointsStore } from "hooks/features";
import { useDeleteData } from "api-hooks/mutations";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";

export default function DeletePoint() {
  const logAction = useLogAction();

  const { selectedPoint } = useDeletePointState();
  const { setSelectedPoint, setMainStep } = useDeletePointState();

  const { mapView, redGraphicsLayer } = useMapViewState();

  const { points, setPoints } = usePointsStore();
  const { deleteData, loading } = useDeleteData(`/points`);

  function handleSubmit() {
    if (!selectedPoint || !mapView) return;

    deleteData({ id: selectedPoint.id, onSuccess: () => {
      setPoints(points.filter((p) => p.id !== selectedPoint.id));
      setSelectedPoint(null);
      mapView?.graphics.removeAll();
      redGraphicsLayer?.removeAll();
      setMainStep("main");
    },});

    logAction({
      message: "User clicked 'Delete' button",
      step: "Delete point",
      newData: {
        point: selectedPoint.omschrijving,
      },
    });
  }

  const content = useContent();

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-white p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-md bg-red-50 text-red-700"><FiAlertTriangle className="size-5" aria-hidden /></span>
          <div className="min-w-0 space-y-1">
            {selectedPoint?.omschrijving && <p className="break-words text-sm font-semibold text-shell-text">{selectedPoint.omschrijving}</p>}
            <p className="text-sm leading-6 text-shell-label">{content.tools.aandachtspuntenVerwijderen.deletePoint.title}</p>
          </div>
        </div>
      </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-shell-border bg-white p-3">
          <button
            type="button"
            onClick={handleSubmit}
            className="danger-button"
            disabled={loading || !selectedPoint}
          >
            {content.common.verwijderen}
          </button>

          <button
            type="button"
            onClick={() => {
              setMainStep("main");

              logAction({
                message: "User clicked 'Cancel' button",
                step: "Delete point",
              });
            }}
            className="quiet-button"
          >
            {content.common.annuleren}
          </button>
        </div>
      <WizardLoadingOverlay show={loading} message={content.tools.aandachtspuntenVerwijderen.deletePoint.loading} />
    </div>
  );
}
