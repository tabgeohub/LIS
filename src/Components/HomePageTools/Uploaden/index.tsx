import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import Step1 from "./Step1";

export default function Uploaden({
  openUploader,
  setOpenUploader,
}: {
  openUploader: boolean;
  setOpenUploader: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <Modal
      className={modalPanelChromeHostClass}
      isOpen={openUploader}
      setIsOpen={setOpenUploader}
    >
      <ConfirmModalChrome
        title="Voeg gegevens toe aan de kaart"
        onClose={() => setOpenUploader(false)}
      >
        <Step1 />
      </ConfirmModalChrome>
    </Modal>
  );
}
