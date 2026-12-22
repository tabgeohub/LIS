import { addToPlanBodyClass, addToPlanStatusCardClass } from "./addToPlanChrome";

export function AddToPlanPlanLoadState(props: {
  isError: boolean;
  onRetry: () => void;
}) {
  return (
    <div className={addToPlanBodyClass}>
      <div
        role={props.isError ? "alert" : "status"}
        className={addToPlanStatusCardClass}
      >
        {props.isError
          ? "Vluchtplannen laden is niet gelukt."
          : "Vluchtplannen laden..."}
        {props.isError && (
          <button
            type="button"
            className="quiet-button ml-2"
            onClick={props.onRetry}
          >
            Opnieuw proberen
          </button>
        )}
      </div>
    </div>
  );
}
