/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import SearchedResults from "./SearchedResults";
import FlightPlans from "./FlightPlans";
import { useSearchedFlightPlans } from "api-hooks/flightPlans";
import { useSearchedPoints } from "api-hooks/points";
import { useSearchKeyword } from "hooks/zustand/ui";
import { EnrichedPointType, FlightPlanType } from "Types";
import PointsBuffer from "./Functions/PointsBuffer";
import PointDetails from "./Points/PointDetails";
import Points from "./Points";
import AddPoint from "./Functions/AddPoint";
import { usePointsStore } from "hooks/features";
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
  const [removedPlans, setRemovedPlans] = useState<{ keyword: string; ids: number[] }>({ keyword: searchKeyword, ids: [] });

  useEffect(() => {
    setRemovedPlans({ keyword: searchKeyword, ids: [] });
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

  const visibleFlightPlans = removedPlans.keyword === searchKeyword
    ? uniqueFlightPlansDats.filter((plan) => !removedPlans.ids.includes(plan.id))
    : uniqueFlightPlansDats;

  const removeFlightPlan = (id: number) => {
    setRemovedPlans((previous) => ({
      keyword: searchKeyword,
      ids: [...(previous.keyword === searchKeyword ? previous.ids : []), id],
    }));
  };

  return (
    <div className="h-full min-h-0">
      {fase === "all" && (
        <SearchedResults
          setFase={handleSetFase}
          flightPlansData={visibleFlightPlans}
          pointsData={uniquePointsData!}
          setTarget={setTarget}
        />
      )}

      {fase === "flightPlans" && (
        <FlightPlans
          setFase={handleSetFase}
          flightPlansData={visibleFlightPlans}
          onRemoveFlightPlan={removeFlightPlan}
        />
      )}

      {fase === "details" && (
        <PointDetails setFase={setFase} clickedPoint={clickedPoint} />
      )}

      {fase === "points" && (
        <Points
          clickedPoint={clickedPoint}
          setFase={handleSetFase}
          pointsData={uniquePointsData}
          setClickedPointDetails={setClickedPoint}
        />
      )}

      {fase === "buffer" && (
        <PointsBuffer
          setFase={handleSetFase}
          target={target}
          pointsData={uniquePointsData}
          flightPlansData={visibleFlightPlans}
          returnFase={bufferReturnFase}
        />
      )}

      {fase === "addPoint" && (
        <AddPoint
          setFase={handleSetFase}
          flightPlansData={visibleFlightPlans}
          pointsData={uniquePointsData}
        />
      )}
    </div>
  );
}
