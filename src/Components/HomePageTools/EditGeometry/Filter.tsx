import PointGeometryFilterPanel from "Components/HomePage/Body/Left/Common/PointGeometryFilterPanel";
import { useContent } from "hooks/useContent";
import type { Geometry } from "hooks/features";
import { panelBodyClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export default function Filter({
  setOpenFilter,
  setFilteredGeometries,
}: {
  setOpenFilter: (value: boolean) => void;
  setFilteredGeometries: (value: Geometry[]) => void;
}) {
  const content = useContent();
  const labels = content.common.filterSection;

  return (
    <div className={`min-h-0 flex-1 overflow-y-auto thin-scrollbar ${panelBodyClass}`}>
      <PointGeometryFilterPanel
        herhalen={null}
        setOpenFilter={setOpenFilter}
        setFilteredPoints={() => undefined}
        setFilteredGeometries={setFilteredGeometries}
        labels={{
          activity: labels.activiteit,
          all: labels.Alle,
          lastFourWeeks: labels.Laatste4weken,
          customPeriod: labels.PeriodeVanTot,
          dateFrom: labels.Periodevan,
          dateTo: labels.Periodetot,
          apply: content.common.filteren,
          cancel: content.common.annuleren,
        }}
      />
    </div>
  );
}
