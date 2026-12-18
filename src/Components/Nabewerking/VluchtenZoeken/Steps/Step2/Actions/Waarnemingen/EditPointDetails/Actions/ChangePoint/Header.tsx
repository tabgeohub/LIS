import { usePointsStore } from "hooks/features";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { panelSectionDividerClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export default function Header({
  setFilterTerm,
}: {
  setFilterTerm: (value: string) => void;
}) {
  const { points } = usePointsStore();
  usePanelHelp(
    `Er zijn ${points.length} aandachtspunten geselecteerd. Met de knop ‘Kaartfilter’ kunnen aandachtspunten op de kaart worden gefilterd.`
  );

  return (
    <>
      <div className="px-lis-section pb-lis-row">
        <input
          placeholder="Filter resultaten"
          onChange={(e) => setFilterTerm(e.target.value)}
          className="inputClass mt-2 !p-1 placeholder:text-[12px]"
          aria-label="Filter resultaten"
        />
      </div>

      <div className={panelSectionDividerClass} />
    </>
  );
}
