import PointGeometryFilterPanel from "Components/HomePage/Body/Left/Common/PointGeometryFilterPanel";
import { useContent } from "hooks/useContent";
import type { EnrichedPointType } from "Types";
import {
  changePointListClass,
  changePointShellClass,
} from "./changePointChrome";

export default function Filter({
  setOpenFilter,
  sourcePoints,
  setFilteredPoints,
}: {
  setOpenFilter: (value: boolean) => void;
  sourcePoints: EnrichedPointType[];
  setFilteredPoints: (value: EnrichedPointType[]) => void;
}) {
  const content = useContent();
  const labels = content.common.filterSection;

  return (
    <div className={changePointShellClass}>
      <div className={changePointListClass}>
        <PointGeometryFilterPanel
          herhalen={null}
          sourcePoints={sourcePoints}
          setOpenFilter={setOpenFilter}
          setFilteredPoints={setFilteredPoints}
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
    </div>
  );
}
