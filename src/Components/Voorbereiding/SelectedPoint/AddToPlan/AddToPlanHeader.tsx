import { CgClose } from "react-icons/cg";
import { PanelHelpButton } from "Components/HomePage/Body/Left/Common/PanelHelp/PanelHelpButton";

export function AddToPlanHeader(props: { onClose: () => void }) {
  return (
    <>
      <div className="relative flex justify-between items-center p-1">
        <PanelHelpButton className="absolute left-1 top-1/2 z-30 -translate-y-1/2" />
        <p></p>
        <p className="text-gray-400">Aandachtspunt toevoegen</p>
        <button onClick={props.onClose}>
          <CgClose className="text-gray-400" />
        </button>
      </div>
      <div className="w-full h-[1px] bg-gray-200 mt-2" />
    </>
  );
}
