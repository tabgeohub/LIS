import { useState } from "react";
import { useMapViewState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { usePointsStore } from "hooks/features";
import { useDeleteData } from "api-hooks/mutations";
import ConfirmationModal from "./ConfirmationModal";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { runMultiPointDelete } from "./runMultiPointDelete";

export default function Buttons() {
  const { withLog, logStep, labels, content } = useWizardButtons("Main step");
  const { clear, selectedPoints, setSelectedPoints } =
    useDeletePointState();
  const { setSelectedTab } = useTabState();
  const { graphicsLayer, graphicsLayerHover, yellowGraphicsLayer, mapView } =
    useMapViewState();
  const { points, setPoints } = usePointsStore();
  const { deleteData, loading } = useDeleteData(`/points`);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  async function handleDelete() {
    if (selectedPoints.length === 0) return;
    setIsDeleting(true);
    try {
      await runMultiPointDelete({
        selectedPoints,
        deleteData,
        points,
        setPoints,
        setSelectedPoints,
        yellowGraphicsLayer,
        graphicsLayer,
        graphicsLayerHover,
        mapView,
        setShowConfirmModal,
        logStep,
      });
    } catch (error) {
      console.error("Error deleting points:", error);
    } finally {
      setIsDeleting(false);
    }
  }

  function handleCancel() {
    clear();
    yellowGraphicsLayer?.removeAll();
    graphicsLayer?.removeAll();
    graphicsLayerHover?.removeAll();
    setSelectedTab("none");
  }

  const selectedPoint = selectedPoints.length > 0 ? selectedPoints[0] : null;

  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-slate-200 px-3 py-2 text-[13px] font-medium">
        {selectedPoint && (
          <span className="min-w-0 flex-1 truncate text-xs font-normal text-slate-600"
            title={selectedPoint.omschrijving}>{selectedPoint.omschrijving}</span>
        )}
        <button type="button" className="h-9 rounded-md px-2 text-slate-600 hover:bg-slate-100"
          onClick={withLog("User clicked 'Cancel' button", handleCancel)}>
          {labels.annuleren}
        </button>
        <button type="button"
          className="h-9 rounded-md bg-red-700 px-3 text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
          disabled={!selectedPoint || isDeleting}
          onClick={() => {
            setShowConfirmModal(true);
            logStep("User clicked 'Delete' button to open confirmation modal");
          }}>
          {content.common.verwijderen}
        </button>
      </div>
      <ConfirmationModal
        isOpen={showConfirmModal}
        setIsOpen={setShowConfirmModal}
        selectedPoint={selectedPoint}
        handleDelete={handleDelete}
        loading={loading}
        isDeleting={isDeleting}
        content={content}
      />
    </>
  );
}
