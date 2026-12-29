import { useState } from "react";
import Buttons from "./Buttons";
import Form from "./Form";
import CancelModal from "Components/Common/CancelModal";
import {
  enrichedAddPointShellClass,
  enrichedAddPointStep3BodyClass,
} from "../../enrichedAddPointChrome";

export default function Step3({ handleCancel }: { handleCancel: () => void }) {
  const [openCancelModal, setOpenCancelModal] = useState(false);

  return (
    <div className={enrichedAddPointShellClass}>
      <div className={enrichedAddPointStep3BodyClass}>
        <Form />
      </div>

      <Buttons handleCancel={handleCancel} />

      <CancelModal
        handleCancel={() => setOpenCancelModal(false)}
        handleSubmit={handleCancel}
        isOpen={openCancelModal}
        setIsOpen={setOpenCancelModal}
      />
    </div>
  );
}
