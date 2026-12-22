/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import Header from "./Header";
import { usePointsStore } from "hooks/features";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import SinglePoint from "./SinglePoints";
import { EnrichedPointType } from "Types";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import Buttons from "./Buttons";
import Filter from "./Filter";
import { useUpdateData } from "api-hooks/mutations";
import LoadingBars from "Components/Common/LoadingBars";
import useLogAction from "hooks/useLogAction";
import {
  canSubmitReplacement,
  filterReplacementCandidates,
  keepReplacementSelection,
  replacementEmptyMessage,
} from "./changePointPicker";
import {
  changePointEmptyClass,
  changePointListClass,
  changePointShellClass,
} from "./changePointChrome";

export default function ChangePoint({
  setAction,
}: {
  setAction: (value: string) => void;
}) {
  const logAction = useLogAction();

  const [filterTerm, setFilterTerm] = useState("");
  const [openFilter, setOpenFilter] = useState(false);
  const [mapFilteredPoints, setMapFilteredPoints] = useState<
    EnrichedPointType[] | null
  >(null);

  const { selectedPoint } = useFinishedPlansState();

  const [newSelectedPoint, setNewSelectedPoint] =
    useState<EnrichedPointType | null>(null);

  const { points } = usePointsStore();
  const { resetFeatures } = useResetFeatures();

  useEffect(() => {
    resetFeatures();
  }, []);

  const { update, loading } = useUpdateData(`/points/${selectedPoint?.id}`);
  const candidatePoints = mapFilteredPoints ?? points;
  const visiblePoints = filterReplacementCandidates(candidatePoints, filterTerm);
  const emptyMessage = replacementEmptyMessage({
    candidateCount: candidatePoints.length,
    matchCount: visiblePoints.length,
  });
  const canSubmit = canSubmitReplacement({
    selectedId: newSelectedPoint?.id,
    loading,
  });

  function handleSubmit() {
    if (!newSelectedPoint || !selectedPoint || loading) return;

    const newUpdatedPoint = {
      omschrijving: newSelectedPoint.omschrijving,
      regio_id: selectedPoint.regio_id,
      xcoordinaat_rd: newSelectedPoint.xcoordinaat_rd,
      ycoordinaat_rd: newSelectedPoint.ycoordinaat_rd,
      latitude: newSelectedPoint.latitude,
      longitude: newSelectedPoint.longitude,
      vertrouwelijk: newSelectedPoint.vertrouwelijk,
      herhalen: selectedPoint.herhalen,
      user_id: selectedPoint.user_id,
      activiteit_id: newSelectedPoint.activiteit_id,
      organisatie_id: newSelectedPoint.organisatie_id,
      specifiek_letten_op: newSelectedPoint.specifiek_letten_op,
      datum: selectedPoint.datum,
      id: selectedPoint.id,
    };

    update({
      data: newUpdatedPoint,
      onSuccess: (responseData) => {
        if (!responseData.result) return;

        resetFeatures();
        setAction("form");
      },
    });

    logAction({
      message: "User clicked 'Submit' button to change point",
      step: "Second step - Change point",
      newData: {
        ...newUpdatedPoint,
      },
    });
  }

  function handleMapFilter(nextPoints: EnrichedPointType[]) {
    setMapFilteredPoints(nextPoints);
    setNewSelectedPoint((current) =>
      keepReplacementSelection(current, nextPoints)
    );
  }

  if (openFilter) {
    return (
      <Filter
        setOpenFilter={setOpenFilter}
        sourcePoints={points}
        setFilteredPoints={handleMapFilter}
      />
    );
  }

  return (
    <div className={changePointShellClass}>
      <Header
        filterTerm={filterTerm}
        setFilterTerm={setFilterTerm}
        onOpenFilter={() => setOpenFilter(true)}
        pointCount={candidatePoints.length}
      />

      <div className={changePointListClass}>
        {emptyMessage ? (
          <p className={changePointEmptyClass} role="status">
            {emptyMessage}
          </p>
        ) : (
          visiblePoints.map((point) => (
            <SinglePoint
              selectedPoint={newSelectedPoint}
              setSelectedPoint={setNewSelectedPoint}
              point={point}
              key={point.id}
            />
          ))
        )}
      </div>

      <Buttons
        setAction={setAction}
        handleSubmit={handleSubmit}
        canSubmit={canSubmit}
      />

      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-500/20">
          <LoadingBars />
        </div>
      )}
    </div>
  );
}
