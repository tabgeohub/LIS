import SelectionStep from "../../Common/SelectionStep";
import Buttons from "./Buttons";

export default function Step3({ basemapString }: { basemapString: string }) {
  return (
    <SelectionStep
      herhalen={false}
      renderFooter={() => <Buttons basemapString={basemapString} />}
    />
  );
}
