import { useState, useMemo } from "react";
import Header from "./Header";
import Buttons from "./Buttons";
import { usePointsStore } from "hooks/features";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { sortPointsWithSelectedFirst } from "./sortDeletePoints";
import { useDeletePointMapSelection } from "./useDeletePointMapSelection";
import { DeletePointsList } from "./DeletePointsList";

export default function Main() {
  const { points } = usePointsStore();
  const { selectedPoints } = useDeletePointState();
  const [filterTerm, setFilterTerm] = useState("");
  useDeletePointMapSelection();

  const sortedPoints = useMemo(
    () =>
      sortPointsWithSelectedFirst({
        points,
        filterTerm,
        selectedPoints,
      }),
    [points, filterTerm, selectedPoints]
  );

  return (
    <div className="flex h-full min-h-[210px] flex-col bg-white">
      <Header setFilterTerm={setFilterTerm} count={sortedPoints.length} />
      <DeletePointsList sortedPoints={sortedPoints} />
      <Buttons />
    </div>
  );
}
