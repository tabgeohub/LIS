import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import { EnrichedPointType } from "Types";
import useLogAction from "hooks/useLogAction";

interface ConfirmationModalProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  selectedPoint: EnrichedPointType | null;
  handleDelete: () => void;
  loading: boolean;
  isDeleting: boolean;
  content: {
    common: {
      verwijderen: string;
      ok: string;
      annuleren: string;
    };
  };
}

export default function ConfirmationModal({
  isOpen,
  setIsOpen,
  selectedPoint,
  handleDelete,
  loading,
  isDeleting,
  content,
}: ConfirmationModalProps) {
  const logAction = useLogAction();

  return (
    <Modal
      className={modalPanelChromeHostClass}
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <ConfirmModalChrome
        title={content.common.verwijderen}
        onClose={() => setIsOpen(false)}
        actions={
          <>
            <button type="button" onClick={handleDelete} className="danger-button">
              {content.common.ok}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                logAction({
                  message: "User clicked 'Cancel' in delete confirmation modal",
                  step: "Main step",
                });
              }}
              className="secondary-button"
            >
              {content.common.annuleren}
            </button>
          </>
        }
      >
        <p className="text-sm text-text">
          Weet je zeker dat je{" "}
          <strong>{selectedPoint?.omschrijving}</strong> wilt verwijderen?
        </p>
      </ConfirmModalChrome>
      <WizardLoadingOverlay show={loading || isDeleting} variant="stacked" />
    </Modal>
  );
}
