/* eslint-disable react-hooks/exhaustive-deps */
import Buttons from "./Buttons";
import { useState } from "react";
import NoneAction from "./Actions/NoneAction";
import EditFlight from "./Actions/EditFlight";
import VliegrouteExporteren from "./Actions/VliegrouteExporteren";
import Waarnemingen from "./Actions/Waarnemingen";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import useDrawPath from "hooks/hover-click/useDrawPath";
import { useSingleFinishedPlan } from "api-hooks/finishedPlans";
import LoadingBars from "Components/Common/LoadingBars";
import { useContent } from "hooks/useContent";
import { useRenderPlanPoints } from "../../hooks/useRenderPlanPoints";
import { useRenderPlanGeometries } from "../../hooks/useRenderPlanGeometries";
import { useFilterPlanPoints } from "../../hooks/useFilterPlanPoints";
import { useUpdateSelectedPlan } from "../../hooks/useUpdateSelectedPlan";

export type ActionType =
  | "none"
  | "waarnemingen"
  | "vluchtBewerken"
  | "vliegroute";

export default function Step2() {
  const [action, setAction] = useState<ActionType>("none");

  const { selectedPlan } = useFinishedPlansState();

  const content = useContent();

  const { data: finishedPlan, isPending: finishedPlanLoading } =
    useSingleFinishedPlan(selectedPlan?.id);

  const { loadingPath } = useDrawPath(finishedPlanLoading);

  // Filter points to only include those in the selected plan
  useFilterPlanPoints();

  // Update selected plan when finished plan data is fetched
  useUpdateSelectedPlan(finishedPlan);

  // Render plan points and geometries using hooks
  // Always render plan-specific points and geometries in Step2
  useRenderPlanPoints();
  useRenderPlanGeometries();

  return (
    <div className="relative h-full">
      {action === "none" && (
        <div className="flex h-full min-h-0 flex-col">
          <div className="thin-scrollbar min-h-0 overflow-y-auto">
            <NoneAction />
          </div>
          <Buttons setAction={setAction} />
        </div>
      )}

      {action === "vluchtBewerken" && <EditFlight setAction={setAction} />}

      {action === "waarnemingen" && <Waarnemingen setAction={setAction} />}

      {action === "vliegroute" && (
        <VliegrouteExporteren setAction={setAction} />
      )}

      {loadingPath && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/80">
          <div className="relative z-10 mx-auto mt-4 flex w-fit flex-col items-center rounded-panel border border-border bg-surface px-lis-outer py-lis-outer shadow-jubilation">
            <p className="animate-pulse text-lg font-semibold text-primary">
              {content.nabewerking.vluchtenZoeken.step2.loadingPath}
            </p>
            <LoadingBars />
          </div>
        </div>
      )}
    </div>
  );
}
