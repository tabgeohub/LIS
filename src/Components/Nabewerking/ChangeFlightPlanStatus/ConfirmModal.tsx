import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { modalPanelChromeHostWideClass } from "Components/Common/modalStyles";
import { useChangePlanStatusState } from "Components/Nabewerking/ChangeFlightPlanStatus/useChangePlanStatusState";
import { useUpdateData } from "api-hooks/mutations";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { formatConfirmMessage } from "helpers/format/formatConfirmMessage";

export default function ConfirmModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  const logAction = useLogAction();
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
        status: "finished",
      },
      onSuccess: () => {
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
    plan: selectedPlan?.omschrijving ?? "",
    status: "uitgevoerd",
  });

  return (
    <Modal
      className={modalPanelChromeHostWideClass}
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
          <div className="space-y-2">
            <p className="text-sm text-text">{line1}</p>
            <p className="text-sm text-text">{modal.body.line2}.</p>
            <p className="text-sm text-text">{modal.body.line3}</p>
          </div>
        </ConfirmModalChrome>
        <WizardLoadingOverlay show={loading} />
      </div>
    </Modal>
  );
}
