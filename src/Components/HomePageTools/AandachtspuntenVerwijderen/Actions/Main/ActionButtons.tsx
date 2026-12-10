import { useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { EnrichedPointType } from "Types";
import PanelActionButtons from "Components/Common/PanelActionButtons";

export default function ActionButtons({ point }: { point: EnrichedPointType }) {
  const { setMainStep, setSelectedPoint, setSelectedPoints } =
    useDeletePointState();

  const { mapView, yellowGraphicsLayer, redGraphicsLayer } = useMapViewState();

  const content = useContent();
  const btns = content.tools.aandachtspuntenVerwijderen.pointsList.btns;

  return (
    <PanelActionButtons
      className="mt-lis-row flex flex-wrap gap-lis-row"
      actions={[
        {
          label: btns.aandachtspuntWijzigen,
          onClick: () => {
            setSelectedPoint(point);
            setMainStep("editSelectedPoint");
          },
        },
        {
          label: btns.aandachtspuntVerwijderen,
          variant: "danger",
          onClick: () => {
            setSelectedPoint(point);
            setMainStep("deletePoint");
          },
        },
        {
          label: btns.waarnemingenBekijken,
          onClick: () => {
            mapView?.graphics.removeAll();
            yellowGraphicsLayer?.removeAll();
            redGraphicsLayer?.removeAll();

            setSelectedPoint(null);
            setSelectedPoints([]);

            setSelectedPoint(point);
            setMainStep("viewPlans");
          },
        },
        {
          label: btns.aandachtspuntToevoegenAanVluchtplan,
          onClick: () => {
            setSelectedPoint(point);
            setMainStep("addToPlan");
          },
        },
      ]}
    />
  );
}
