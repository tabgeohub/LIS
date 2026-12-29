import { useGetFlightTimesDistance } from "Components/HomePage/hooks/map/useGetFlightTimesDistance";
import { FlightPlanType } from "Types";
import { formatFlightPlanDate } from "../../flightPlanDate";

export default function Details({
  flightPlan,
}: {
  flightPlan: FlightPlanType;
}) {
  const { beginTime, endTime, durationSeconds, totalDistance } =
    useGetFlightTimesDistance({ flightPlan });

  if (!flightPlan) return null;

  return (
    <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
      <div className="space-y-3 rounded-card border border-shell-border bg-white p-3">
      <h3 className="text-sm font-semibold text-shell-text">Details</h3>

      <div>
        <p className="text-sm text-shell-caption">Aanmaker vliegplan</p>
        <p className="text-sm">
          {flightPlan?.waarnemer ? flightPlan?.waarnemer : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Aanmaakdatum</p>
        <p className="text-sm">
          {flightPlan?.datum ? formatFlightPlanDate(flightPlan.datum) : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Vluchtnummer</p>
        <p className="text-sm">
          {flightPlan?.vluchtnummer ? flightPlan?.vluchtnummer : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Waarnemer</p>
        <p className="text-sm">
          {flightPlan?.waarnemer ? flightPlan?.waarnemer : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Piloot</p>
        <p className="text-sm">
          {flightPlan?.piloot ? flightPlan?.piloot : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Inspectiedatum</p>
        <p className="text-sm">
          {flightPlan?.datum ? formatFlightPlanDate(flightPlan.datum) : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">luchtvaartuig</p>
        <p className="text-sm">
          {flightPlan?.luchtvaartuig ? flightPlan?.luchtvaartuig : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Regio</p>
        <p className="text-sm">
          {flightPlan?.regio_id ? flightPlan?.regio_id : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Aantal passagiers</p>
        <p className="text-sm">
          {flightPlan?.passagiers ? flightPlan?.passagiers : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Doel en hoofdthema</p>
        <p className="text-sm">
          {flightPlan?.hoofdthema ? flightPlan?.hoofdthema : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Aanvullende informatie</p>
        <p className="text-sm">
          {flightPlan?.aanvullende ? flightPlan?.aanvullende : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Geplande vliegduur</p>
        <p className="text-sm">
          {flightPlan?.geplandeVliegduur ? flightPlan?.geplandeVliegduur : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Begintijd en datum</p>
        <p className="text-sm">{beginTime ? beginTime : "-"}</p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Eindtijd en datum</p>
        <p className="text-sm">{endTime ? endTime : "-"}</p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Werkelijke vliegduur</p>
        <p className="text-sm">{durationSeconds ? durationSeconds : "-"}</p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Gevlogen afstand</p>
        <p className="text-sm">
          {typeof totalDistance === "number"
            ? `${totalDistance.toFixed(4)} m`
            : "-"}
        </p>
      </div>

      <div>
        <p className="text-sm text-shell-caption">Status</p>
        <p className="text-sm">
          {flightPlan?.status ? flightPlan?.status : "-"}
        </p>
      </div>
      </div>
    </div>
  );
}
