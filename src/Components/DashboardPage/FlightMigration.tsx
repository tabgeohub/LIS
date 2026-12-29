import { ChangeEvent, useEffect, useState } from "react";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import {
  dashboardActionLinkClass,
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
  dashboardTableCellClass,
  dashboardTableHeadClass,
} from "./dashboardStyles";

type Flight = { id: string; vluchtnummer?: string; datum?: string; regio_id?: string; completion_count?: number; migrationStatus?: string };
type Envelope = { payload: { source: { flightId: string; environment: string }; expiresAt: string }; digest: string; keyId: string; signature: string };
type Proposal = { ready: boolean; conflicts: string[]; mappings: { points: Array<{ action: string }>; geometries: Array<{ action: string }> }; counts: { points: number; geometries: number; completions: number; attachments: number; logs: number; hasPath: boolean } };
type Preview = { source: { flightId: string; flightNumber?: string; flightDate?: string | null }; region: string; proposal: Proposal };
type Mode = "source" | "destination" | "fixture" | null;

const localDemoFlights: Flight[] = [
  { id: "local-finished-001", vluchtnummer: "DEMO-001", datum: "2026-11-03", regio_id: "Demo region", completion_count: 4, migrationStatus: "Local preview" },
  { id: "local-finished-002", vluchtnummer: "DEMO-002", datum: "2026-10-28", regio_id: "Demo region", completion_count: 2, migrationStatus: "Local preview" },
];
function localBrowser() { return ["localhost", "127.0.0.1"].includes(window.location.hostname); }
function flightDate(value: string | null | undefined) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB");
}
function flightDateTime(value: string | null | undefined) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString("en-GB");
}
async function api(path: string, options: RequestInit = {}) {
  const response = await fetch(`${getBackEndUrl()}/api/migrations${path}`, { credentials: "include", ...options, headers: { accept: "application/json", ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.code || "MIGRATION_REQUEST_FAILED");
  return data;
}

const noticeClass =
  "rounded-card border border-[#FDE68A] bg-[#FFFBEB] p-3 text-sm leading-[22px] text-[#78350F]";
const infoClass =
  "rounded-control border border-primary/25 bg-primary-muted p-3 text-sm text-primary-dark";
const successClass =
  "rounded-control border border-primary/25 bg-primary-muted p-3 text-sm text-text";

export default function FlightMigration() {
  const [mode, setMode] = useState<Mode>(null);
  const [csrf, setCsrf] = useState("");
  const [flights, setFlights] = useState<Flight[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  const [region, setRegion] = useState("");
  const [envelope, setEnvelope] = useState<Envelope | null>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [result, setResult] = useState<{ destinationFlightId: string; region: string } | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const configured = await api("/mode");
        setMode(configured.mode);
        setCsrf(configured.csrfToken || "");
        if (configured.mode === "source") {
          const data = await api("/flights");
          setFlights(data.flights || []);
          setCsrf(data.csrfToken || configured.csrfToken || "");
        } else {
          const data = await api("/regions");
          setRegions(data.regions || []);
          setCsrf(data.csrfToken || configured.csrfToken || "");
        }
      } catch (error) {
        const reason = error instanceof Error ? error.message : "MIGRATION_REQUEST_FAILED";
        if (localBrowser()) {
          setMode("fixture");
          setFlights(localDemoFlights);
          setNotice("Synthetic local preview data is shown because no local backend is running. It is not TST or PROD data.");
        } else setNotice(`Flight transfer is unavailable in this environment (${reason}).`);
      }
    };
    void load();
  }, []);

  async function downloadExport(id: string) {
    setBusy(true); setNotice("");
    try {
      const data = await api(`/flights/${encodeURIComponent(id)}/exports`, { method: "POST", headers: { "x-lis-migration-csrf": csrf } });
      const blob = new Blob([JSON.stringify(data.envelope, null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob); link.download = data.fileName || `lis-finished-flight-${id}.json`; link.click();
      URL.revokeObjectURL(link.href);
      setNotice(`Signed package downloaded. It expires ${flightDateTime(data.expiresAt)}. Sign in to PROD and upload it there.`);
    } catch (error) { setNotice(error instanceof Error ? error.message : "Unable to create package"); }
    finally { setBusy(false); }
  }

  async function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setPreview(null); setResult(null); setNotice("");
    if (!file) { setEnvelope(null); return; }
    try {
      const value = JSON.parse(await file.text()) as Envelope;
      if (!value?.payload?.source?.flightId || !value.digest || !value.keyId || !value.signature) throw new Error("INVALID_EXPORT");
      setEnvelope(value);
    } catch { setEnvelope(null); setNotice("This is not a valid LIS transfer package."); }
  }

  async function createPreview() {
    if (!envelope || !region) return;
    setBusy(true); setNotice("");
    try {
      const data = await api("/imports/preview", { method: "POST", headers: { "content-type": "application/json", "x-lis-migration-csrf": csrf }, body: JSON.stringify({ envelope, destinationRegion: region }) });
      setPreview(data);
    } catch (error) { setNotice(error instanceof Error ? error.message : "Unable to preview package"); }
    finally { setBusy(false); }
  }

  async function commitImport() {
    if (!envelope || !preview) return;
    setBusy(true); setNotice("");
    try {
      const data = await api("/imports", { method: "POST", headers: { "content-type": "application/json", "x-lis-migration-csrf": csrf }, body: JSON.stringify({ envelope, destinationRegion: preview.region }) });
      setResult(data);
    } catch (error) { setNotice(error instanceof Error ? error.message : "Import failed"); }
    finally { setBusy(false); }
  }

  if (mode === "destination") return (
    <section className="max-w-3xl space-y-5">
      <h1 className="text-xl font-semibold text-text">Import finished flight plan</h1>
      <p className={noticeClass}>One-shot transfer: no import history is stored. If the import times out, do not retry it before checking PROD manually.</p>
      {notice && <p className={noticeClass}>{notice}</p>}
      {result && (
        <p className={successClass}>
          Imported to{" "}
          <a
            className="font-medium text-primary underline hover:text-primary-hover"
            href={`/dashboard/flight/${encodeURIComponent(result.destinationFlightId)}`}
          >
            production flight {result.destinationFlightId}
          </a>{" "}
          in {result.region}.
        </p>
      )}
      {!result && (
        <>
          <label className="labelClass block">
            Signed TST package
            <input
              className="inputClass mt-1"
              type="file"
              accept="application/json,.json"
              onChange={selectFile}
            />
          </label>
          {envelope && (
            <p className="text-sm text-text-muted">
              Package flight: {envelope.payload.source.flightId}; expires:{" "}
              {flightDateTime(envelope.payload.expiresAt)}
            </p>
          )}
          <label className="labelClass block">
            Production region
            <select
              className="inputClass mt-1"
              value={region}
              onChange={(event) => {
                setRegion(event.target.value);
                setPreview(null);
              }}
            >
              <option value="">Select a region</option>
              {regions.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          {!preview && (
            <button
              type="button"
              className="primary-button px-4"
              disabled={!envelope || !region || busy}
              onClick={createPreview}
            >
              Preview import
            </button>
          )}
          {preview && (
            <div className={`${dashboardPanelClass} space-y-3 p-4`}>
              <p className="text-sm text-text">
                Flight: {preview.source.flightNumber || preview.source.flightId}; date:{" "}
                {flightDate(preview.source.flightDate)}
              </p>
              <p className="text-sm text-text-muted">
                Points: {preview.proposal.counts.points}; geometries:{" "}
                {preview.proposal.counts.geometries}; completions:{" "}
                {preview.proposal.counts.completions}; photos:{" "}
                {preview.proposal.counts.attachments}; logs:{" "}
                {preview.proposal.counts.logs}.
              </p>
              <p className="text-sm text-text-muted">
                Reused points:{" "}
                {preview.proposal.mappings.points.filter((item) => item.action === "reuse").length}
                ; new points:{" "}
                {preview.proposal.mappings.points.filter((item) => item.action === "create").length}.
              </p>
              {preview.proposal.conflicts.length > 0 && (
                <ul className="list-disc pl-5 text-sm text-danger">
                  {preview.proposal.conflicts.map((conflict) => (
                    <li key={conflict}>{conflict}</li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                className="danger-button px-4"
                disabled={!preview.proposal.ready || busy}
                onClick={commitImport}
              >
                Import to PROD
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );

  return (
    <section className="space-y-4">
      {mode === "fixture" ? (
        <p className={infoClass}>
          Read-only local preview. It never exports or transfers data.
        </p>
      ) : (
        <p className={noticeClass}>
          Download a signed package for one finished flight. No package or transfer history is
          stored.
        </p>
      )}
      {notice && <p className={noticeClass}>{notice}</p>}
      <div className={dashboardPanelClass}>
        <div className={dashboardPanelHeaderClass}>
          <h1 className={dashboardPanelTitleClass}>Finished flight plans</h1>
        </div>
        <div className={`${dashboardPanelBodyClass} overflow-x-auto`}>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Flight</th>
              <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Date</th>
              <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Region</th>
              <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Completed items</th>
              <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Status</th>
              <th className={`px-6 py-3 ${dashboardTableHeadClass}`} />
            </tr>
          </thead>
          <tbody>
            {flights.length === 0 && (
              <tr>
                <td className={`${dashboardTableCellClass} text-text-muted`} colSpan={6}>
                  No finished flight plans found.
                </td>
              </tr>
            )}
            {flights.map((flight) => (
              <tr
                key={flight.id}
                className="border-b border-border transition-colors duration-theme hover:bg-primary-muted"
              >
                <td className={dashboardTableCellClass}>{flight.vluchtnummer || flight.id}</td>
                <td className={`${dashboardTableCellClass} tabular-nums text-text-muted`}>{flightDate(flight.datum)}</td>
                <td className={`${dashboardTableCellClass} text-text-muted`}>{flight.regio_id || "—"}</td>
                <td className={`${dashboardTableCellClass} tabular-nums text-text-muted`}>{flight.completion_count ?? "—"}</td>
                <td className={`${dashboardTableCellClass} text-text-muted`}>{flight.migrationStatus || "—"}</td>
                <td className={dashboardTableCellClass}>
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    <a
                      href={`/dashboard/flight/${encodeURIComponent(flight.id)}`}
                      className={dashboardActionLinkClass}
                    >
                      View
                    </a>
                    {mode === "source" && (
                      <button
                        type="button"
                        className="primary-button px-3"
                        disabled={busy || flight.migrationStatus === "Needs review"}
                        onClick={() => downloadExport(flight.id)}
                      >
                        Download transfer package
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </section>
  );
}
