import { useContent } from "hooks/useContent";
import { LuLayoutTemplate, LuMapPin } from "react-icons/lu";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import FlightPlanChoice from "../FlightPlanChoice";
import ImportVluchtPlan from "../ImportVluchtPlan";

export default function Fase1({
  setFase,
  setStep,
}: {
  setFase: (value: number) => void;
  setStep: (value: number) => void;
}) {
  const content = useContent();
  const step = content.voorbereiding.vluchtAanmaken.step1;
  usePanelHelp(step.text1);

  return (
    <ScrollButtonsLayout
      buttons={
        <button type="button" className="quiet-button" onClick={() => setStep(1)}>
          {content.common.annuleren}
        </button>
      }
    >
      <div className="space-y-2 px-3 py-4">
        <h2 className="pb-1 text-sm font-semibold text-text">{step.startQuestion}</h2>
        <FlightPlanChoice
          icon={LuLayoutTemplate}
          iconClassName="bg-blue-50 text-primary"
          title={step.vluchtenTemplate}
          description={step.templateDescription}
          onClick={() => setFase(2)}
        />
        <FlightPlanChoice
          icon={LuMapPin}
          iconClassName="bg-teal-50 text-teal-700"
          title={step.aandachtspunten}
          description={step.pointsDescription}
          onClick={() => setStep(3)}
        />
        <ImportVluchtPlan />
      </div>
    </ScrollButtonsLayout>
  );
}
