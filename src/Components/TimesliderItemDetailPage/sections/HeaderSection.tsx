import { Link } from "react-router-dom";
import ReadOnlyVanTotRange from "./ReadOnlyVanTotRange";

function normalizeVluchtnummerLabel(vluchtnummer?: string | null): string | null {
  const trimmed = vluchtnummer?.trim();
  return trimmed ? trimmed : null;
}

type Props = {
  itemName: string;
  /** Flight number for the selected plan; shown under the point/geometry name when set. */
  vluchtnummer?: string | null;
  dateFrom: string;
  dateTo: string;
  onAllPlansClick: () => void;
};

export default function HeaderSection({
  itemName,
  vluchtnummer,
  dateFrom,
  dateTo,
  onAllPlansClick,
}: Props) {
  const vluchtLabel = normalizeVluchtnummerLabel(vluchtnummer);

  return (
    <header className="flex min-h-14 w-full shrink-0 flex-wrap items-center justify-between gap-3 border-b border-shell-border bg-white px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          to="/"
          className="shrink-0 text-sm font-medium text-primary hover:underline"
        >
          ← Kaart
        </Link>
        <div className="min-w-0 flex-1">
          <span
            className="block truncate text-sm font-semibold text-gray-900"
            title={itemName}
          >
            {itemName}
          </span>
          {vluchtLabel ? (
            <p
              className="mt-0.5 truncate text-sm text-shell-label"
              title={`Vluchtnummer : ${vluchtLabel}`}
            >
              <span>Vluchtnummer : </span>
              {vluchtLabel}
            </p>
          ) : null}
        </div>
      </div>
      <div className="justify-self-center">
        <ReadOnlyVanTotRange dateFrom={dateFrom} dateTo={dateTo} />
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onAllPlansClick}
          className="shrink-0 rounded-control border border-shell-border bg-white px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-shell-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          Meer datums bekijken
        </button>
      </div>
    </header>
  );
}
