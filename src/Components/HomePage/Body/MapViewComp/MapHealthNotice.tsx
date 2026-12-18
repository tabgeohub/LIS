import { useArcGISAuth } from "Components/Common/ArcGISAuthProvider";
import { useMapHealth } from "./useMapHealth";
import { requestArcgisRefresh } from "@helpers/tokens/arcgisRefreshCoordinator";
import { useState } from "react";

export function MapHealthNotice() {
  const auth = useArcGISAuth();
  const map = useMapHealth();
  const [retrying, setRetrying] = useState(false);
  if (auth.status === "signedOut" || auth.status === "expired" || auth.status === "noRole") return null;
  const sessionIssue = auth.status === "unavailable" || auth.status === "forbidden";
  const message = auth.status === "checking" ? "Sessie wordt gecontroleerd…"
    : auth.status === "forbidden" ? "U heeft geen toegang tot de kaart."
    : auth.status === "unavailable" ? "De verbinding met de kaart of aanmeldservice is tijdelijk niet beschikbaar."
    : map.health === "loading" ? "Kaart wordt geladen…"
    : map.health === "basemapFailed" ? "De achtergrondkaart kon niet worden geladen."
    : map.health === "layersFailed" ? `Niet beschikbaar: ${map.failedLayers.join(", ")}.${map.canRetryLayers ? "" : " Controleer de lagenlijst of vernieuw de pagina."}`
    : map.health === "viewFailed" ? "De kaart kon niet worden weergegeven."
    : "";
  if (!message) return null;
  const canRetry = sessionIssue ? auth.status !== "forbidden" : map.health !== "loading" && (map.health !== "layersFailed" || map.canRetryLayers) && auth.status === "ready";
  return (
    <div role="status" aria-live="polite" className="absolute left-14 right-14 top-2 z-20 mx-auto flex max-h-[calc(100%-1rem)] max-w-lg flex-wrap items-center gap-x-3 gap-y-1 overflow-y-auto rounded-md border border-border bg-white px-3 py-2 text-sm text-text shadow-md">
      <span className="min-w-0 flex-1">{message}</span>
      {canRetry && <button type="button" disabled={retrying} className="shrink-0 font-semibold text-primary underline disabled:opacity-50" onClick={() => {
        if (sessionIssue) { auth.retry(); return; }
        setRetrying(true);
        void requestArcgisRefresh().then(map.retry).catch(() => {}).finally(() => setRetrying(false));
      }}>{retrying ? "Bezig…" : "Opnieuw proberen"}</button>}
    </div>
  );
}
