export function AllPlansCheckbox(props: {
  showAllPlans: boolean;
  setShowAllPlans: (value: boolean) => void;
}) {
  return (
    <div className="sticky top-0 z-10 flex w-full shrink-0 items-center gap-x-1 border-b border-gray-300 bg-white px-2 py-1.5">
      <input
        type="checkbox"
        className="cursor-pointer"
        id="allPlans"
        checked={props.showAllPlans}
        onChange={() => props.setShowAllPlans(!props.showAllPlans)}
      />
      <label
        htmlFor="allPlans"
        className="cursor-pointer text-[12px] font-semibold text-primary"
      >
        Alle vluchtplannen
      </label>
    </div>
  );
}
