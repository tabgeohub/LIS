import { useEffect, useState, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { useAuth } from "hooks/zustand/ui";
import type {
  FinishedFlightPlanType,
  FinishedGeometryType,
  FinishedPointType,
} from "Types/finished_plans";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import {
  dashboardActionLinkClass,
  dashboardPageClass,
  dashboardPanelBodyClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "./dashboardStyles";

const detailPanelClass =
  "overflow-hidden rounded-panel border border-border bg-white";

function canViewFlight(role: string | undefined) {
  return (
    role === "admin" ||
    Boolean(role?.startsWith("RWS ")) ||
    Boolean(role?.startsWith("EXT "))
  );
}

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
}

function DetailRow({
  label,
  value,
  numeric = false,
}: {
  label: string;
  value: ReactNode;
  numeric?: boolean;
}) {
  return (
    <>
      <dt className="text-text-muted">{label}</dt>
      <dd className={numeric ? "tabular-nums text-text" : "text-text"}>{value}</dd>
    </>
  );
}

function MetadataGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold text-text">{title}</h2>
      <dl className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

function pointLabel(point: FinishedPointType) {
  return point.omschrijving || `Point ${point.id}`;
}

function DashboardFlightShell({ children }: { children: ReactNode }) {
  return (
    <div className={dashboardPageClass}>
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <div className="mx-auto px-4 py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function MigratedFlightDetail() {
  const { id } = useParams();
  const user = useAuth((state) => state.user);
  const [flight, setFlight] = useState<FinishedFlightPlanType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");
    setFlight(null);
    fetch(
      `${getBackEndUrl()}/api/finished_plans/getSingleFinishedFlightPlan/${encodeURIComponent(id)}`,
      { credentials: "include" }
    )
      .then(async (response) => {
        if (!response.ok) throw new Error("Flight unavailable or outside your region");
        return response.json();
      })
      .then((data) => {
        const next = (data?.result ?? data) as FinishedFlightPlanType | null;
        if (!next || typeof next !== "object") {
          setError("Flight unavailable or outside your region");
          setFlight(null);
          return;
        }
        setFlight(next);
      })
      .catch(() => setError("Flight unavailable or outside your region"))
      .finally(() => setLoading(false));
  }, [id]);

  if (!canViewFlight(user.role)) {
    return (
      <DashboardFlightShell>
        <p className="text-sm text-text">Sign in to view this flight.</p>
      </DashboardFlightShell>
    );
  }

  const points = flight?.points_data ?? [];
  const geometries = flight?.geometries ?? [];
  const path = flight?.path ?? [];

  return (
    <DashboardFlightShell>
      <a href="/dashboard" className={dashboardActionLinkClass}>
        Dashboard
      </a>

      <section className={`${detailPanelClass} mt-6`}>
        <div className={dashboardPanelHeaderClass}>
          <h1 className={dashboardPanelTitleClass}>Production flight {id}</h1>
        </div>
        <div className={`${dashboardPanelBodyClass} space-y-6 text-sm`}>
          {loading ? (
            <p className="text-text-muted">Loading flight...</p>
          ) : error ? (
            <p className="text-danger" role="alert">
              {error}
            </p>
          ) : flight ? (
            <>
              <MetadataGroup title="Flight details">
                <DetailRow label="Flight number" value={displayValue(flight.vluchtnummer)} />
                <DetailRow
                  label="Date"
                  value={displayValue(flight.datum)}
                  numeric
                />
                <DetailRow
                  label="Region"
                  value={displayValue(
                    (flight as FinishedFlightPlanType & { regio_id?: string }).regio_id
                  )}
                />
                <DetailRow label="Status" value={displayValue(flight.status)} />
              </MetadataGroup>

              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-text">Description</h2>
                <p className="text-text">{displayValue(flight.omschrijving)}</p>
              </section>

              <MetadataGroup title="Flight data">
                <DetailRow label="Theme" value={displayValue(flight.hoofdthema)} />
                <DetailRow label="Pilot" value={displayValue(flight.piloot)} />
                <DetailRow label="Observer" value={displayValue(flight.waarnemer)} />
                <DetailRow
                  label="Aircraft"
                  value={displayValue(flight.luchtvaartuig)}
                />
                <DetailRow
                  label="Flight duration"
                  value={displayValue(flight.vliegduur)}
                  numeric
                />
                <DetailRow
                  label="Passengers"
                  value={displayValue(flight.passagiers)}
                  numeric
                />
                <DetailRow label="Basemap" value={displayValue(flight.basemap)} />
                <DetailRow
                  label="Path points"
                  value={path.length}
                  numeric
                />
              </MetadataGroup>

              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-text">Additional data</h2>
                <p className="text-text">{displayValue(flight.aanvullende)}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-text">
                  Points{" "}
                  <span className="tabular-nums font-normal text-text-muted">
                    ({points.length})
                  </span>
                </h2>
                {points.length === 0 ? (
                  <p className="text-text-muted">No points stored on this flight.</p>
                ) : (
                  <ul className="space-y-2">
                    {points.map((point) => (
                      <li
                        key={point.id}
                        className="rounded-control border border-border px-3 py-2"
                      >
                        <p className="font-medium text-text">{pointLabel(point)}</p>
                        <p className="tabular-nums text-text-muted">
                          {displayValue(point.latitude)}, {displayValue(point.longitude)}
                          {" · RD "}
                          {displayValue(point.xcoordinaat_rd)},{" "}
                          {displayValue(point.ycoordinaat_rd)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-text">
                  Geometries{" "}
                  <span className="tabular-nums font-normal text-text-muted">
                    ({geometries.length})
                  </span>
                </h2>
                {geometries.length === 0 ? (
                  <p className="text-text-muted">
                    No geometries stored on this flight.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {geometries.map((geometry: FinishedGeometryType) => (
                      <li
                        key={geometry.id}
                        className="rounded-control border border-border px-3 py-2"
                      >
                        <p className="font-medium text-text">
                          {geometry.geometry_omschrijving ||
                            geometry.geometry_type ||
                            `Geometry ${geometry.id}`}
                        </p>
                        <p className="text-text-muted">
                          {displayValue(geometry.geometry_type)}
                          {" · "}
                          <span className="tabular-nums">
                            {geometry.points?.length ?? 0} points
                          </span>
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </>
          ) : null}
        </div>
      </section>
    </DashboardFlightShell>
  );
}
