import SelectedPlansPointsListBody from "./List/SelectedPlansPointsListBody";
import SelectedPlansPointsListEmpty from "./List/SelectedPlansPointsListEmpty";
import SelectedPlansPointsListHeader from "./List/SelectedPlansPointsListHeader";
import { useSelectedPlansListData } from "./Common/useSelectedPlansListData";
import { useTimesliderRightListHover } from "./Common/useTimesliderRightListHover";

export default function SelectedPlansPointsList() {
  const listItems = useSelectedPlansListData();
  const { onPointEnter, onGeometryEnter, onLeave } =
    useTimesliderRightListHover();

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white">
      <SelectedPlansPointsListHeader count={listItems.length} />
      <div className="min-h-0 flex-1 overflow-auto thin-scrollbar bg-shell-ribbon">
        {listItems.length === 0 ? (
          <SelectedPlansPointsListEmpty />
        ) : (
          <SelectedPlansPointsListBody
            items={listItems}
            onPointEnter={onPointEnter}
            onGeometryEnter={onGeometryEnter}
            onLeave={onLeave}
          />
        )}
      </div>
    </div>
  );
}
