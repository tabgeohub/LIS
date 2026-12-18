import TemplateSelectionStep from "../TemplateSelectionStep";
import { useTemplateFlightSelectionStepProps } from "../useTemplateFlightSelectionStepProps";
import Buttons from "./Buttons";

export default function Step2() {
  const selection = useTemplateFlightSelectionStepProps(2);
  return (
    <TemplateSelectionStep {...selection} footer={<Buttons />} />
  );
}
