import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import { Geometry } from "hooks/features";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { geometryDisplayName } from "./EditForm/helpers/labels";

interface ConfirmationModalProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  selectedGeometry: Geometry | null;
  handleDelete: () => void;
  loading: boolean;
  isDeleting: boolean;
}

export default function ConfirmationModal({
  isOpen,
  setIsOpen,
  selectedGeometry,
  handleDelete,
  loading,
  isDeleting,
}: ConfirmationModalProps) {
  const logAction = useLogAction();
  const content = useContent();
  const label = selectedGeometry
    ? geometryDisplayName(selectedGeometry)
    : "deze geometrie";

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
                  step: "Edit Geometry",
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
          Weet je zeker dat je <strong>{label}</strong> wilt verwijderen?
        </p>
      </ConfirmModalChrome>
      <WizardLoadingOverlay show={loading || isDeleting} variant="stacked" />
    </Modal>
  );
}
