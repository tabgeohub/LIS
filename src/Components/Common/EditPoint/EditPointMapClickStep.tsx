import { CgSpinner } from "react-icons/cg";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { FiMapPin } from "react-icons/fi";

export default function EditPointMapClickStep({
  instructionText,
  saveLabel,
  enterCoordinatesLabel,
  cancelLabel,
  onSave,
  onEnterCoordinates,
  onCancel,
  isLoading,
  loadingText,
}: {
  instructionText: string;
  saveLabel: string;
  enterCoordinatesLabel: string;
  cancelLabel: string;
  onSave: () => void;
  onEnterCoordinates: () => void;
  onCancel: () => void;
  isLoading: boolean;
  loadingText: string;
}) {
  usePanelHelp(["Klik op de kaart", instructionText]);

  return (
    <div>
      <div className="flex items-start gap-3 rounded-lg border border-shell-border bg-white p-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-primary"><FiMapPin className="size-5" aria-hidden /></span>
        <p className="text-sm leading-6 text-shell-text">{instructionText}</p>
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button type="button" onClick={onSave} className="primary-button">
          {saveLabel}
        </button>

        <button type="button" onClick={onEnterCoordinates} className="secondary-button">
          {enterCoordinatesLabel}
        </button>

        <button type="button" onClick={onCancel} className="secondary-button">
          {cancelLabel}
        </button>
      </div>

      {isLoading && (
        <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center bg-surface/50 opacity-50">
          <div className="flex flex-col items-center justify-center">
            <CgSpinner className="animate-spin text-6xl text-primary" />
            <p className="text-sm text-text-muted">{loadingText}</p>
          </div>
        </div>
      )}
    </div>
  );
}
