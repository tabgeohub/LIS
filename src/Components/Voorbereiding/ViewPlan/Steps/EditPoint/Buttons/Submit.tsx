import { useOpenTable } from "hooks/zustand/ui";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { useUpdateData } from "api-hooks/mutations";
import { useContent } from "hooks/useContent";
import type { EditPointDetailFields } from "./editPointDetailFields";

export default function Submit({
  omschrijving,
  activiteit,
  organisatie,
  specifiekLettenOp,
  herhalen,
}: EditPointDetailFields) {
  const { clickedPoint, setStep, selectedPlan, setSelectedPlan } = useViewPlanState();
  const { pointsTable, setPointsTable } = useOpenTable();

  const { update: updatePoint, loading } = useUpdateData(
    `/points/${pointsTable[clickedPoint]?.id}`
  );

  function handleSubmit() {
    const pointToUpdate = pointsTable[clickedPoint];

    if (!pointToUpdate) return;

    updatePoint({
      data: {
        omschrijving: omschrijving,
        regio_id: pointToUpdate.regio_id,
        xcoordinaat_rd: pointToUpdate.xcoordinaat_rd,
        ycoordinaat_rd: pointToUpdate.ycoordinaat_rd,
        latitude: pointToUpdate.latitude,
        longitude: pointToUpdate.longitude,
        vertrouwelijk: pointToUpdate.vertrouwelijk,
        herhalen: herhalen ? 1 : 0,
        user_id: pointToUpdate.user_id,
        activiteit_id: activiteit,
        organisatie_id: organisatie,
        specifiek_letten_op: specifiekLettenOp,
        id: pointToUpdate.id,
      },
      onSuccess: () => {
        const updated = { ...pointToUpdate, omschrijving, herhalen: herhalen ? 1 : 0, activiteit_id: activiteit,
          organisatie_id: organisatie, specifiek_letten_op: specifiekLettenOp };
        setPointsTable(pointsTable.map((point) => point.id === updated.id ? updated : point));
        if (selectedPlan) setSelectedPlan({ ...selectedPlan,
          points: selectedPlan.points.map((point) => point.id === updated.id ? updated : point),
        });
        setStep(2);
      },
    });
  }

  const content = useContent();

  return (
    <button type="button" className="primary-button" disabled={loading} onClick={handleSubmit}>
      {content.common.opslaan}
    </button>
  );
}
