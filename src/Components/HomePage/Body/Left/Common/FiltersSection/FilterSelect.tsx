import type { SelectCompProps } from "Components/Common/FormComponents/SelectComp";
import { filterControlClass, filterFieldClass } from "Components/Common/FilterPanelChrome";

export default function FilterSelect(props: SelectCompProps) {
  return (
    <label className={filterFieldClass}>
      <span>{props.label}{props.required && " *"}</span>
      <select aria-label={props.label} className={`${filterControlClass} cursor-pointer`} value={props.value} disabled={props.disabled} required={props.required} onChange={(event) => props.setValue(event.target.value)}>
        {props.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}
