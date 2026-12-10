import { CgSpinner } from "react-icons/cg";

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
  return (
    <div>
      <p className="text-gray-800 leading-3 text-[12px]">Klik op de kaart</p>

      <p className="text-gray-800 leading-3 text-[12px] mt-2">
        {instructionText}
      </p>

      <div className="mt-4 flex aspect-square w-[35px] cursor-pointer items-center justify-center rounded-control border border-border bg-surface transition-all duration-theme group hover:border-primary hover:bg-primary">
        <div className="h-2 w-2 rounded-full border border-border bg-primary transition-all duration-theme group-hover:bg-white" />
      </div>

      <div className="mt-6 flex justify-end gap-x-1 text-[12px]">
        <button onClick={onSave} className="primary-button">
          {saveLabel}
        </button>

        <button onClick={onEnterCoordinates} className="secondary-button">
          {enterCoordinatesLabel}
        </button>

        <button onClick={onCancel} className="secondary-button">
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
