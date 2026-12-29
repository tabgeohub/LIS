/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import SearchedResults from "./SearchedResults";
import FlightPlans from "./FlightPlans";
import { useSearchedFlightPlans } from "api-hooks/flightPlans";
import { useSearchedPoints } from "api-hooks/points";
import { useHiddenSearchResults, useSearchKeyword } from "hooks/zustand/ui";
import { withoutHidden } from "hooks/zustand/ui/hiddenSearchResults";
import { EnrichedPointType, FlightPlanType } from "Types";
import PointsBuffer from "./Functions/PointsBuffer";
import PointDetails from "./Points/PointDetails";
import Points from "./Points";
import AddPoint from "./Functions/AddPoint";
import { usePointsStore } from "hooks/features";
import { hidePointFromMap } from "Components/HomePage/hooks/results/hidePointFromTable";
import LoadingBars from "Components/Common/LoadingBars";

export default function SearchedResultsTab() {
  const [fase, setFase] = useState<string>("all");
  const [bufferReturnFase, setBufferReturnFase] = useState<string>("all");
  const [target, setTarget] = useState<string>("");

  const handleSetFase = (value: string) => {
    if (value === "buffer" && fase !== "buffer") {
      setBufferReturnFase(fase);
    }
    setFase(value);
  };
  const [clickedPoint, setClickedPoint] = useState<
    EnrichedPointType | undefined
  >();
  const [uniquePointsData, setUniquePointsData] =
    useState<EnrichedPointType[]>();
  const [uniqueFlightPlansDats, setUniqueFlightPlansDats] =
    useState<FlightPlanType[]>();

  const { searchKeyword } = useSearchKeyword();
  const hidden = useHiddenSearchResults();

  useEffect(() => {
    hidden.reset();
  }, [searchKeyword]);

  const { data: flightPlansData, isLoading: flightPlansLoading } =
    useSearchedFlightPlans(searchKeyword);

  const { data: pointsData, isLoading: pointsLoading } =
    useSearchedPoints(searchKeyword);

  const { setPoints } = usePointsStore();

  useEffect(() => {
    if (!pointsData) return;
    setUniquePointsData(
      Array.from(new Map(pointsData.map((p) => [p.id, p])).values())
    );
    if (!flightPlansData) return;
    setUniqueFlightPlansDats(
      Array.from(new Map(flightPlansData.map((p) => [p.id, p])).values())
    );
    setPoints(pointsData);
  }, [pointsData, flightPlansData]);

  if (
    flightPlansLoading ||
    pointsLoading ||
    !uniqueFlightPlansDats ||
    !uniquePointsData
  ) {
    return (
      <div className="flex h-full min-h-0 flex-col bg-shell-ribbon">
        <div className="flex min-h-12 items-center justify-center border-b border-border bg-white px-4 py-2 text-sm font-semibold text-shell-text">
          ZoekResultaten: {searchKeyword}
        </div>
        <div className="p-4">
          <LoadingBars />
        </div>
      </div>
    );
  }

  const visibleFlightPlans = withoutHidden(uniqueFlightPlansDats, hidden.planIds);
  const removePoint = (id: number) => {
    hidden.hidePoint(id);
    hidePointFromMap(id);
  };

  const visiblePoints = withoutHidden(uniquePointsData, hidden.pointIds);

  return (
    <div className="h-full min-h-0">
      {fase === "all" && (
        <SearchedResults
          setFase={handleSetFase}
          flightPlansData={visibleFlightPlans}
          pointsData={visiblePoints}
          setTarget={setTarget}
        />
      )}

      {fase === "flightPlans" && (
        <FlightPlans
          setFase={handleSetFase}
          flightPlansData={visibleFlightPlans}
          onRemoveFlightPlan={hidden.hidePlan}
        />
      )}

      {fase === "details" && (
        <PointDetails
          setFase={setFase}
          clickedPoint={clickedPoint}
          onRemovePoint={removePoint}
        />
      )}

      {fase === "points" && (
        <Points
          clickedPoint={clickedPoint}
          setFase={handleSetFase}
          pointsData={visiblePoints}
          setClickedPointDetails={setClickedPoint}
          onRemovePoint={removePoint}
        />
      )}

      {fase === "buffer" && (
        <PointsBuffer
          setFase={handleSetFase}
          target={target}
          pointsData={visiblePoints}
          flightPlansData={visibleFlightPlans}
          returnFase={bufferReturnFase}
        />
      )}

      {fase === "addPoint" && (
        <AddPoint
          setFase={handleSetFase}
          flightPlansData={visibleFlightPlans}
          pointsData={visiblePoints}
        />
      )}
    </div>
  );
}
