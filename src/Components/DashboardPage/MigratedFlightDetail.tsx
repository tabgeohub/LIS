import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { useAuth } from "hooks/zustand/ui";
import { dashboardActionLinkClass, dashboardPanelClass } from "./dashboardStyles";

export default function MigratedFlightDetail() {
  const { id } = useParams();
  const user = useAuth((state) => state.user);
  const [flight, setFlight] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    fetch(
      `${getBackEndUrl()}/api/finished_plans/getSingleFinishedFlightPlan/${encodeURIComponent(id)}`,
      { credentials: "include" }
    )
      .then(async (response) => {
        if (!response.ok) throw new Error("Flight unavailable or outside your region");
        return response.json();
      })
      .then((data) => setFlight(data.result ?? data))
      .catch(() => setError("Flight unavailable or outside your region"));
  }, [id]);

  if (
    user.role !== "admin" &&
    !user.role?.startsWith("RWS ") &&
    !user.role?.startsWith("EXT ")
  ) {
    return <p className="bg-surface-sunken p-8 text-text">Sign in to view this flight.</p>;
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-surface-sunken p-8">
      <a href="/dashboard" className={dashboardActionLinkClass}>
        Dashboard
      </a>
      <h1 className="mt-4 text-xl font-semibold text-text">Production flight {id}</h1>
      {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      {flight && (
        <dl className={`${dashboardPanelClass} mt-6 grid grid-cols-2 gap-4 p-6 text-sm`}>
          <dt className="text-text-muted">Flight number</dt>
          <dd className="text-text">{String(flight.vluchtnummer ?? "—")}</dd>
          <dt className="text-text-muted">Date</dt>
          <dd className="text-text">{String(flight.datum ?? "—")}</dd>
          <dt className="text-text-muted">Region</dt>
          <dd className="text-text">{String(flight.regio_id ?? "—")}</dd>
          <dt className="text-text-muted">Status</dt>
          <dd className="text-text">{String(flight.status ?? "—")}</dd>
        </dl>
      )}
    </main>
  );
}
