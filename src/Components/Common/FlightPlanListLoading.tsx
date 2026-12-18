export function FlightPlanPlaceholders() {
  return (
    <div role="status" aria-label="Vluchtplannen laden" className="space-y-2 motion-safe:animate-pulse">
      {[1, 2, 3, 4, 5, 6].map((index) => (
        <div key={index} className="flight-plan-card flex-col gap-2 p-3">
          <div className="flex w-full items-center gap-2">
            <div className="size-7 rounded-md bg-blue-50" />
            <div className="h-3 w-2/5 rounded bg-slate-200" />
            <div className="ml-auto h-2 w-1/4 rounded bg-slate-100" />
          </div>
          <div className="h-2 w-4/5 rounded bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

export default function FlightPlanListLoading() {
  return (
    <div className="flight-plan-list">
      <input disabled className="inputClass" placeholder="Filter resultaten" />
      <FlightPlanPlaceholders />
    </div>
  );
}
