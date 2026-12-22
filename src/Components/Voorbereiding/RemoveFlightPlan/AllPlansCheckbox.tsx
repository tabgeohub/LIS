import {
  removeFlightPlanAllPlansCheckboxClass,
  removeFlightPlanAllPlansLabelClass,
  removeFlightPlanAllPlansRowClass,
} from "./removeFlightPlanChrome";

export function AllPlansCheckbox(props: {
  showAllPlans: boolean;
  setShowAllPlans: (value: boolean) => void;
}) {
  return (
    <label htmlFor="allPlans" className={removeFlightPlanAllPlansRowClass}>
      <input
        type="checkbox"
        className={removeFlightPlanAllPlansCheckboxClass}
        id="allPlans"
        checked={props.showAllPlans}
        onChange={() => props.setShowAllPlans(!props.showAllPlans)}
      />
      <span className={removeFlightPlanAllPlansLabelClass}>
        Alle vluchtplannen
      </span>
    </label>
  );
}
