import { useState } from "react";
import Form from "./Form";
import PointsList from "./PointsList";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import ViewPlanPanel from "../../ViewPlanPanel";
import Buttons from "./Buttons";
import PointsAdding from "./PointsAdding";
import { useViewPlanStepMap } from "./useViewPlanStepMap";
import { useViewPlanSelectionGraphic } from "./useViewPlanSelectionGraphic";
import { viewPlanCaptionClass } from "../../viewPlanChrome";

export default function Step2({ vluchtnummer, setVluchtnummer, handleCancel, refetch }: {
  vluchtnummer: string;
  setVluchtnummer: (value: string) => void;
  handleCancel: () => void;
  refetch: () => void;
}) {
  const [tab, setTab] = useState<"details" | "flight" | "items">("details");
  useViewPlanSelectionGraphic();
  const { clickedPoint, setClickedPoint, clickedGeometry, setClickedGeometry, setStep, selectedPlan } = useViewPlanState();
  const { selectTargetPoint, selectTargetGeometry } = useViewPlanStepMap({
    selectedPlan, clickedPoint, setClickedPoint, setClickedGeometry,
  });

  return (
    <ViewPlanPanel footer={
      <Buttons vluchtnummer={vluchtnummer} handleCancel={handleCancel} refetch={refetch} />
    }>
      <div className="border-b border-border bg-slate-50 px-3 py-3">
        <p className={viewPlanCaptionClass}>Vluchtplan informatie</p>
        <h2 className="break-words text-lg font-semibold text-slate-900">{vluchtnummer}</h2>
      </div>
      <div className="flex flex-wrap gap-1 border-b border-border px-2" aria-label="Vluchtplan onderdelen">
        {([["details", "Details"], ["flight", "Vluchtgegevens"], ["items", "Onderdelen"]] as const).map(([key, label]) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}
            className={`border-b-2 px-2 py-2 text-sm font-medium ${tab === key ? "border-primary text-primary" : "border-transparent text-slate-600"}`}>
            {label}
          </button>
        ))}
      </div>
      {tab === "details" && <div className="p-3"><Form section="details" vluchtnummer={vluchtnummer} setVluchtnummer={setVluchtnummer} /></div>}
      {tab === "flight" && <div className="p-3"><Form section="flight" vluchtnummer={vluchtnummer} setVluchtnummer={setVluchtnummer} /></div>}
      {tab === "items" && <>
        <PointsList clickedPoint={clickedPoint} clickedGeometry={clickedGeometry}
          selectTargetPoint={(index) => { setClickedGeometry(null); selectTargetPoint(index); }}
          selectTargetGeometry={selectTargetGeometry} />
        <PointsAdding setStep={setStep} />
      </>}
    </ViewPlanPanel>
  );
}
