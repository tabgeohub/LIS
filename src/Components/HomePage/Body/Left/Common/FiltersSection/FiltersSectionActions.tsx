import { useFilterState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { usePointsStore } from "hooks/features";
import { useResetPointFilters } from "hooks/features/useResetPointFilters";

export function FiltersSectionActions() {
  const { fetchPoints } = usePointsStore();
  const { resetPointFilters } = useResetPointFilters();
  const content = useContent();
  const f = useFilterState();

  return (
    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white px-lis-section py-lis-row">
      <button
        type="button"
        onClick={() =>
          fetchPoints({
            naamAandachtspunt: f.naamAandachtspunt,
            activiteit: f.activiteit,
            organisatie: f.organisatie,
            van: f.van,
            tot: f.tot,
            herhalen: f.herhalen,
            regio: f.regio,
          })
        }
        className="primary-button"
      >
        {content.common.filteren}
      </button>
      <button
        type="button"
        onClick={resetPointFilters}
        className="quiet-button"
      >
        {content.common.annuleren}
      </button>
    </div>
  );
}
