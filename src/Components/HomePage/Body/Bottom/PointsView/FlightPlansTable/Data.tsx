/* eslint-disable react-hooks/exhaustive-deps */
import { FlightPlanType } from "Types";
import { tableCellClass } from "../../bottomPanelClasses";
import { formatFlightPlanCellValue } from "./flightPlanColumnHelpers";
import { useSyncFlightPlanTimes } from "./useSyncFlightPlanTimes";

export default function Data({
  plan,
  visibleColumnsPlans,
}: {
  plan: FlightPlanType;
  visibleColumnsPlans: string[];
}) {
  useSyncFlightPlanTimes(plan);

  return (
    <>
      {visibleColumnsPlans.map((col) => {
        const text = String(formatFlightPlanCellValue(plan, col) ?? "");
        return (
          <td key={col} className={tableCellClass} title={text}>
            {text}
          </td>
        );
      })}
    </>
  );
}
