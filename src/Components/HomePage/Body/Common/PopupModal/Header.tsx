import { usePopUpState } from "hooks/zustand/ui";
import useHandleClosePopUp from "Components/HomePage/hooks/popUpModal/useHandleClosePopUp";
import { CgClose } from "react-icons/cg";
import { mapPopupCloseClass, mapPopupHeaderClass } from "Components/HomePage/Body/MapViewComp/mapChromeStyles";

export default function Header({
  setOpenModal: _setOpenModal,
}: {
  setOpenModal: (value: boolean) => void;
}) {
  const { clickedPoint } = usePopUpState();

  const handleClose = useHandleClosePopUp();

  return (
    <div className={`${mapPopupHeaderClass} -mx-lis-section mb-lis-row rounded-t-panel`}>
      <p className="min-w-0 flex-1 truncate text-base font-semibold text-text">
        {clickedPoint.id !== 0 && clickedPoint.omschrijving}
      </p>

      <button
        type="button"
        onClick={handleClose}
        aria-label="Sluiten"
        className={mapPopupCloseClass}
      >
        <CgClose className="text-lg" aria-hidden />
      </button>
    </div>
  );
}
