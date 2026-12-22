import LoadingBars from "Components/Common/LoadingBars";
import { removeFlightPlanLoadingClass } from "./removeFlightPlanChrome";

export default function Loading() {
  return (
    <div role="status" aria-live="polite" className={removeFlightPlanLoadingClass}>
      <LoadingBars />
      <span className="sr-only">Vluchtplannen laden</span>
    </div>
  );
}
