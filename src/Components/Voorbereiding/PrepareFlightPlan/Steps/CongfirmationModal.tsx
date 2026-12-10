import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { FlightPlanType } from "Types";

export default function CongfirmationModal({
  openModal,
  setOpenModal,
  selectedPlan,
  handleConfirm,
}: {
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
  selectedPlan: FlightPlanType | null;
  handleConfirm: () => void;
}) {
  const logAction = useLogAction();
  const content = useContent();
  const modal = content.voorbereiding.vluchtplanVoorbereiding.confirmModal;

  return (
    <Modal
      className={modalPanelChromeHostClass}
      isOpen={openModal}
      setIsOpen={setOpenModal}
    >
      <ConfirmModalChrome
        title={modal.title}
        onClose={() => setOpenModal(false)}
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                handleConfirm();
                logAction({
                  message:
                    "User clicked 'Confirm' button to prepare the flight plan",
                  step: "Confirm modal",
                });
              }}
              className="primary-button"
            >
              {modal.ok}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenModal(false);
                logAction({
                  message: "User clicked 'Cancel' button",
                  step: "Confirm modal",
                });
              }}
              className="secondary-button"
            >
              {modal.annuleren}
            </button>
          </>
        }
      >
        <p className="text-sm text-text">
          {modal.messageP1} <strong>{selectedPlan?.vluchtnummer}</strong>{" "}
          {modal.messageP2}
        </p>
      </ConfirmModalChrome>
    </Modal>
  );
}
