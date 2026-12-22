import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import FlightPlanClickableRow from "Components/Common/FlightPlanClickableRow";
import { useHoveredPlanState } from "hooks/zustand/hoveredPlanState";
import { FlightPlanType } from "Types";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { saveAs } from "file-saver";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import useLogAction from "hooks/useLogAction";
import { usePlanClick } from "hooks/hover-click/usePlanClick";
import usePlanHover from "hooks/hover-click/usePlanHover";
import { POINT_EXPORT_COLUMNS } from "helpers/points/pointColumnKeys";
import { buildFlightPlanPointExportRows } from "Components/HomePage/helpers/points/flightPlanPointExcel";
import { buildXlsxBuffer } from "Components/HomePage/helpers/tableExports/xlsxExport";
import { viewPlanStatusLabel } from "../../viewPlanAvailability";
import { flightPlanStatusTagClass } from "Components/Common/flightPlanSummaryChrome";

export default function SinglePlan({
  plan,
}: {
  plan: FlightPlanType;
}) {
  const logAction = useLogAction();
  const { handleClick } = usePlanClick();
  const { handleHover, handleMouseLeave } = usePlanHover();
  const { setHoveredPoints } = useHoveredPlanState();
  const { setSelectedPlan, selectedPlan } = useViewPlanState();

  const exportExcel = (plan: FlightPlanType) => {
    const columns = [...POINT_EXPORT_COLUMNS] as const;
    const rows = buildFlightPlanPointExportRows(plan);
    const wbout = buildXlsxBuffer({
      rows,
      sheetName: "Points",
      header: columns as unknown as string[],
    });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, `${plan.vluchtnummer}.xlsx`);

    logAction({
      message: "User clicked 'Export' button to export a flight plan",
      step: "View plan",
      newData: {
        vluchtnummer: plan.vluchtnummer,
        planId: plan.id,
      },
    });
  };

  return (
    <FlightPlanClickableRow
      selected={selectedPlan?.id === plan.id}
      onMouseEnter={() => handleHover(plan)}
      onMouseLeave={() => {
        setHoveredPoints(null);
        handleMouseLeave();
      }}
      onClick={() => {
        setSelectedPlan(plan);
        handleClick(plan, setSelectedPlan);
        logAction({
          message: "User selected a flight plan",
          step: "View plan",
          newData: { vluchtnummer: plan.vluchtnummer, planId: plan.id },
        });
      }}
      action={
        <button
          type="button"
          title="Exporteren naar Excel"
          aria-label={`Exporteer ${plan.vluchtnummer} naar Excel`}
          className="mr-2 mt-2 grid size-8 shrink-0 place-items-center rounded-md text-primary hover:bg-blue-100"
          onClick={() => exportExcel(plan)}
        >
          <PiMicrosoftExcelLogoFill size={19} aria-hidden />
        </button>
      }
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <FlightPlanSummary plan={plan} />
        <span className={flightPlanStatusTagClass}>
          {viewPlanStatusLabel(plan.status)}
        </span>
      </span>
    </FlightPlanClickableRow>
  );
}
