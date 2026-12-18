import { usePointsStore } from "hooks/features";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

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
      <div className="pb-1.5 px-1">
        <input
          placeholder="Filter resultaten"
          onChange={(e) => setFilterTerm(e.target.value)}
          className="inputClass mt-2 !p-1 placeholder:text-[12px]"
        />
      </div>

      <div className="bg-gray-200 w-full h-[1px]" />
    </>
  );
}
