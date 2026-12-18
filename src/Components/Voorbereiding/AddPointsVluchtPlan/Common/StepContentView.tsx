import Filter from "Components/Voorbereiding/AddPointsVluchtPlan/Common/Filter";
import StepContentLists from "./StepContentLists";
import type { StepContentViewProps } from "./stepContentViewProps";

export function StepContentView(p: StepContentViewProps) {
  if (p.openFilter) {
    return (
      <div className="h-full p-1.5">
        <Filter
          herhalen={p.herhalen}
          setOpenFilter={p.setOpenFilter}
          setFilteredPoints={p.setFilteredPoints}
          setFilteredGeometries={p.setFilteredGeometries}
        />
      </div>
    );
  }

  const { openFilter: _o, setFilteredPoints: _f, ...lists } = p;
  return <StepContentLists {...lists} />;
}
