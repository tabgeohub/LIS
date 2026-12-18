import { useOpenTable, useTabState } from "hooks/zustand/ui";
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";
import { BsTextParagraph } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { useOpenAllTable } from "hooks/zustand/ui";
import { useCloseBottomTable } from "./useCloseBottomTable";

export default function Head({
  vluchtnummer,
  showTableDiv,
  setShowTableDiv,
}: {
  vluchtnummer: string;
  showTableDiv: boolean;
  setShowTableDiv: (showTableDiv: boolean) => void;
}) {
  const { pointsTable, geometriesTable, view } = useOpenTable();
  const { selectedTab } = useTabState();
  const isViewPlan = selectedTab === "viewPlan";
  const closeTable = useCloseBottomTable();
  const { openAllTable, setOpenAllTable } = useOpenAllTable();

  return (
    <div className="min-w-0 max-w-full overflow-hidden">
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-border px-3 py-1.5">
        <h4 className="min-w-0 truncate text-sm font-medium text-slate-600">
          {isViewPlan ? `Onderdelen · ${vluchtnummer} (${pointsTable.length + (geometriesTable?.length ?? 0)})` : `Aandachtspunten vluchtplan '${vluchtnummer}' (${pointsTable.length})`}
        </h4>
        <div className="flex gap-x-2">
          <button
            type="button"
            aria-label={showTableDiv ? "Tabelacties sluiten" : "Tabelacties openen"}
            onClick={() => {
              setShowTableDiv(!showTableDiv);
            }}
            className="quiet-button p-1 text-gray-500"
          >
            <BsTextParagraph />
          </button>
          <button
            type="button"
            aria-label={openAllTable ? "Tabel verkleinen" : "Tabel vergroten"}
            onClick={() => {
              setOpenAllTable(!openAllTable);
            }}
            className="quiet-button p-1 text-gray-500"
          >
            {openAllTable ? (
              <IoMdArrowDropdown className="text-2xl" />
            ) : (
              <IoMdArrowDropup className="text-2xl" />
            )}
          </button>
          <button
            type="button"
            aria-label="Tabel sluiten"
            onClick={closeTable}
            className="quiet-button p-1 text-gray-500"
          >
            <IoClose />
          </button>
        </div>
      </div>

      {view === "points" && !isViewPlan && <div className="bg-gray-100 w-full h-8" />}
    </div>
  );
}
