import type { Dispatch, DragEventHandler, SetStateAction } from "react";
import { IoClose } from "react-icons/io5";
import { MdFilterAlt } from "react-icons/md";
import { RxDragHandleDots2 } from "react-icons/rx";
import {
  DRAG_COLUMN_LABEL,
  tableColumnLabel,
  tableHeaderButtonClass,
  tableHeaderClass,
} from "../../../bottomPanelClasses";

type DraggableTableHeaderProps<Column extends string> = {
  columns: Column[];
  setColumns: Dispatch<SetStateAction<Column[]>>;
  handleDragStart: (column: string) => void;
  handleDragOver: DragEventHandler<HTMLTableCellElement>;
  handleDrop: (
    column: string,
    columns: Column[],
    setColumns: Dispatch<SetStateAction<Column[]>>
  ) => void;
  removeColumn: (
    column: string,
    setColumns: Dispatch<SetStateAction<Column[]>>
  ) => void;
};

export default function DraggableTableHeader<Column extends string>({
  columns,
  setColumns,
  handleDragStart,
  handleDragOver,
  handleDrop,
  removeColumn,
}: DraggableTableHeaderProps<Column>) {
  return (
    <thead className={tableHeaderClass}>
      <tr>
        <th className="px-2 py-2">
          <MdFilterAlt className="text-xl text-text-muted" aria-hidden />
        </th>
        {columns.map((column) => (
          <th
            key={column}
            className="cursor-move px-2 py-2"
            draggable
            onDragStart={() => handleDragStart(column)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(column, columns, setColumns)}
          >
            <div className="flex justify-between items-center gap-1">
              <button
                type="button"
                title={DRAG_COLUMN_LABEL}
                aria-label={DRAG_COLUMN_LABEL}
                className={tableHeaderButtonClass}
              >
                <RxDragHandleDots2 aria-hidden />
              </button>
              <span className="min-w-0 break-words">{tableColumnLabel(column)}</span>
              <button
                type="button"
                aria-label="Kolom verwijderen"
                className={tableHeaderButtonClass}
                onClick={() => removeColumn(column, setColumns)}
              >
                <IoClose aria-hidden />
              </button>
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
}
