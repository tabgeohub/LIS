import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { modalPanelChromeHostWideClass } from "Components/Common/modalStyles";
import { useChangePlanStatusState } from "Components/Nabewerking/ChangeFlightPlanStatus/useChangePlanStatusState";
import { useUpdateData } from "api-hooks/mutations";
import { useQueryClient } from "@tanstack/react-query";
import { invalidateFlightPlanQueries } from "lib/invalidateFlightPlanQueries";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { formatConfirmMessage } from "helpers/format/formatConfirmMessage";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import { FiAlertTriangle } from "react-icons/fi";

export default function ConfirmModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  const logAction = useLogAction();
  const queryClient = useQueryClient();
  const { update, loading } = useUpdateData(
    "/flightPlans/updateFlightPlanStatus"
  );
  const { selectedPlan, setSelectedPlan } = useChangePlanStatusState();
  const content = useContent();
  const modal = content.nabewerking.changeFlightPlanStatus.confirmStatusModal;

  function handleSubmit() {
    update({
      data: {
        id: selectedPlan?.id,
        status: "didnt-happen",
      },
      onSuccess: () => {
        setSelectedPlan(null);
        setOpen(false);
      },
      // The flight may have been uploaded meanwhile: reload the list.
      onError: () => {
        invalidateFlightPlanQueries(queryClient, "/flightPlans/updateFlightPlanStatus");
        setSelectedPlan(null);
        setOpen(false);
      },
    });
    logAction({
      message: "User clicked 'Wijzigen' button",
      step: "Confirm modal",
    });
  }

  const line1 = formatConfirmMessage(modal.body.line1, {
    plan: selectedPlan?.omschrijving?.trim() || selectedPlan?.vluchtnummer || "",
    status: "afgesloten zonder inspectie",
  });

  return (
    <Modal
      className={`${modalPanelChromeHostWideClass} max-h-[90vh] !overflow-y-auto`}
      isOpen={open}
      setIsOpen={setOpen}
    >
      <div className="relative">
        <ConfirmModalChrome
          title={modal.title}
          onClose={() => setOpen(false)}
          actions={
            <>
              <button
                type="button"
                disabled={loading}
                onClick={handleSubmit}
                className="primary-button"
              >
                {modal.buttons.confirm}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  logAction({
                    message: "User clicked 'Cancel' button",
                    step: "Confirm modal",
                  });
                }}
                className="secondary-button"
              >
                {modal.buttons.cancel}
              </button>
            </>
          }
        >
          <div className="space-y-3">
            {selectedPlan && (
              <div className="flight-plan-card p-3">
                <FlightPlanSummary
                  plan={{
                    ...selectedPlan,
                    omschrijving: selectedPlan.omschrijving?.trim() === selectedPlan.vluchtnummer?.trim()
                      ? ""
                      : selectedPlan.omschrijving,
                  }}
                />
              </div>
            )}
            <p className="text-sm text-shell-text">{line1}</p>
            <div className="flex items-start gap-3 rounded-card border border-[#FDE68A] bg-[#FFFBEB] p-3 text-sm leading-[22px] text-[#78350F]">
              <FiAlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
              <div className="space-y-2">
                <p>{modal.body.line2}</p>
                <p className="font-semibold">{modal.body.line3}</p>
              </div>
            </div>
          </div>
        </ConfirmModalChrome>
        <WizardLoadingOverlay show={loading} />
      </div>
    </Modal>
  );
}
