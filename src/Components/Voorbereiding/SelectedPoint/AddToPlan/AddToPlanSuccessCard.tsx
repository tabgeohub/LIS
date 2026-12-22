import { FiCheckCircle } from "react-icons/fi";
import {
  addToPlanSuccessCardClass,
  addToPlanSuccessIconClass,
} from "./addToPlanChrome";
import { formatAddToPlanSuccessMessage } from "./addToPlanDisplay";

export function AddToPlanSuccessCard(props: {
  plan: { vluchtnummer?: string | null; omschrijving?: string | null } | null;
}) {
  return (
    <div role="status" className={addToPlanSuccessCardClass}>
      <FiCheckCircle aria-hidden className={addToPlanSuccessIconClass} />
      <p>{formatAddToPlanSuccessMessage(props.plan)}</p>
    </div>
  );
}
