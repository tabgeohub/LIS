import { useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { FlightPlanType } from "Types";
import { FiCheckCircle } from "react-icons/fi";

export default function Step2({
  selectedPlan,
}: {
  selectedPlan: FlightPlanType;
}) {
  const logAction = useLogAction();

  const { mapView, redGraphicsLayer, yellowGraphicsLayer } = useMapViewState();
  const { setSelectedPoint, setSelectedPoints, setMainStep } =
    useDeletePointState();

  function handleCancel() {
    setSelectedPoint(null);
    setSelectedPoints([]);
    setMainStep("main");

    mapView?.graphics.removeAll();
    redGraphicsLayer?.removeAll();
    yellowGraphicsLayer?.removeAll();

    logAction({
      message: "User clicked 'Cancel' button",
      step: "Add to plan - Step no",
    });
  }

  const content = useContent();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
      <div role="status" className="flex items-start gap-3 rounded-lg border border-shell-border bg-white p-4 text-sm leading-6 text-shell-text">
        <FiCheckCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-green-700" />
        <p>
        {content.tools.aandachtspuntenVerwijderen.addToPlan.step2Text} '
        {selectedPlan?.omschrijving}'.</p>
      </div>
      </div>
      <div className="flex shrink-0 justify-end border-t border-shell-border bg-white p-3">
        <button type="button" onClick={handleCancel} className="quiet-button">
          {content.common.annuleren}
        </button>
      </div>
    </div>
  );
}
