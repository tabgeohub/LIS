import TemplateSelectionStep from "../TemplateSelectionStep";
import { useTemplateFlightSelectionStepProps } from "../useTemplateFlightSelectionStepProps";
import Buttons from "./Buttons";

export default function Step3({ name }: { name: string }) {
  const selection = useTemplateFlightSelectionStepProps(3);
  return (
    <TemplateSelectionStep {...selection} footer={<Buttons name={name} />} />
  );
}
