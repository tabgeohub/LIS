import PointGeometryFilterPanel from "Components/HomePage/Body/Left/Common/PointGeometryFilterPanel";
import { useContent } from "hooks/useContent";
import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";

export default function Filter({
  setOpenFilter,
  setFilteredPoints,
  setFilteredGeometries,
  herhalen,
}: {
  setOpenFilter: (value: boolean) => void;
  setFilteredPoints: (value: EnrichedPointType[]) => void;
  setFilteredGeometries?: (value: Geometry[]) => void;
  herhalen: boolean;
}) {
  const { common } = useContent();

  return (
    <PointGeometryFilterPanel
      setOpenFilter={setOpenFilter}
      setFilteredPoints={setFilteredPoints}
      setFilteredGeometries={setFilteredGeometries}
      herhalen={herhalen}
      closeBeforeFilter
      labels={{
        activity: "Activiteit",
        all: "Alle",
        lastFourWeeks: "Laatste 4 weken",
        customPeriod: common.filterSection.PeriodeVanTot,
        dateFrom: "Periode van",
        dateTo: "Periode tot",
        apply: "Filter",
        cancel: "Annuleren",
      }}
    />
  );
}
