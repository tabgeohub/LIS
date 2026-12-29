type ResultTabPointsFooterProps = {
  total: number;
  summaryText: string;
  pageInfoText: string;
};

export default function ResultTabPointsFooter({
  total,
  summaryText,
  pageInfoText,
}: ResultTabPointsFooterProps) {
  const totalPages = 1;

  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-shell-border px-3 py-2 text-sm text-shell-label">
      <span>
        {summaryText
          .replace("{start}", String(total === 0 ? 0 : 1))
          .replace("{end}", String(total))
          .replace("{total}", String(total))}
      </span>
      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Vorige pagina"
            className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-shell-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            &laquo;
          </button>
          <span className="tabular-nums">
            {pageInfoText.replace("{current}", String(1)).replace("{totalPages}", String(totalPages))}
          </span>
          <button
            type="button"
            aria-label="Volgende pagina"
            className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-shell-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
}
