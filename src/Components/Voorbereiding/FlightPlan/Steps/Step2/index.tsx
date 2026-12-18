import SelectionStep from "../../Common/SelectionStep";
import Buttons from "./Buttons";

export default function Step2() {
  return (
    <SelectionStep
      herhalen
      renderFooter={(setOpenFilter) => <Buttons setOpenFilter={setOpenFilter} />}
    />
  );
}
