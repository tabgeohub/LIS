import PointGeometryFilterPanel from "Components/HomePage/Body/Left/Common/PointGeometryFilterPanel";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { usePointsStore } from "hooks/features";
import { useContent } from "hooks/useContent";
import { panelBodyClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export default function Filter() {
  const { setMainStep } = useDeletePointState();
  const { setPoints } = usePointsStore();
  const content = useContent();
  const filterLabels = content.layout.filterSection;

  return (
    <div className={`min-h-0 flex-1 overflow-y-auto thin-scrollbar ${panelBodyClass}`}>
      <PointGeometryFilterPanel
        herhalen={null}
        setOpenFilter={(open) => {
          if (!open) setMainStep("main");
        }}
        setFilteredPoints={setPoints}
        labels={{
          activity: filterLabels.activiteit,
          all: content.common.filterSection.Alle,
          lastFourWeeks: content.common.filterSection.Laatste4weken,
          customPeriod: content.common.filterSection.PeriodeVanTot,
          dateFrom: content.common.filterSection.Periodevan,
          dateTo: content.common.filterSection.Periodetot,
          apply: content.common.filteren,
          cancel: content.common.annuleren,
        }}
      />
    </div>
  );
}
