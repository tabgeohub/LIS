import { EnrichedPointType } from "Types";
import { useContent } from "hooks/useContent";
import ResultTabPointsListFrame from "./ResultTabPointsListFrame";

export default function PointsListEdit({
  clickedPoint,
  setFase,
  setClickedPointDetails,
}: {
  clickedPoint: EnrichedPointType | undefined;
  setFase: (value: string) => void;
  setClickedPointDetails: (value: EnrichedPointType | undefined) => void;
}) {
  const content = useContent();

  return (
    <ResultTabPointsListFrame
      clickedPoint={clickedPoint}
      setClickedPoint={setClickedPointDetails}
      setFase={setFase}
      summaryText={content.bottomSection.pagination.showingResults}
      pageInfoText={content.bottomSection.pagination.pageInfo}
    />
  );
}
