import { EnrichedPointType } from "Types";

export default function Navigation({
  pointsData,
}: {
  pointsData: EnrichedPointType[];
}) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-white px-3 py-2 text-sm text-shell-label">
      <span>
        Weergeven resultaat 1 - {pointsData.length} (Totaal: {pointsData.length}
        )
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Vorige pagina"
          className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          &laquo;
        </button>
        <span className="tabular-nums">Pagina 1 van 1</span>
        <button
          type="button"
          aria-label="Volgende pagina"
          className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          &raquo;
        </button>
      </div>
    </div>
  );
}
