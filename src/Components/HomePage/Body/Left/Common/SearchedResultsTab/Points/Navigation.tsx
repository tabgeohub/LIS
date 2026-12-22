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
        <button className="text-gray-400 hover:text-gray-600">&laquo;</button>
        <span>Pagina 1 van 1</span>
        <button className="text-gray-400 hover:text-gray-600">&raquo;</button>
      </div>
    </div>
  );
}
