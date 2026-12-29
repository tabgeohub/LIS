import { useEffect, useRef, useState } from "react";
import Search from "@arcgis/core/widgets/Search";
import { watch } from "@arcgis/core/core/reactiveUtils";
import { useMapViewState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { resolveLocation } from "../../helpers/pointLocation";
import { setPointLocation } from "../../state/useEnrichedPointState";
import { FiMapPin } from "react-icons/fi";
import {
  enrichedAddPointInstructionClass,
  enrichedAddPointLocationCardClass,
  enrichedAddPointLocationPinClass,
  enrichedAddPointSearchShellClass,
  enrichedAddPointStatusClass,
} from "../../enrichedAddPointChrome";

export default function MapLocation() {
  const mapView = useMapViewState((state) => state.mapView);
  const container = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<__esri.SearchViewModel["state"]>("loading");
  const logAction = useLogAction();
  const log = useRef(logAction);
  log.current = logAction;

  useEffect(() => {
    if (!mapView || mapView.destroyed || !container.current) return;
    let fromSearch = false;
    function select(point: __esri.Point | null | undefined, source: "map" | "search") {
      const location = point?.longitude != null && point.latitude != null
        ? resolveLocation("WGS84", point.longitude, point.latitude) : null;
      fromSearch = source === "search";
      setPointLocation(location);
      setMessage(location ? "" : "Klik op de kaart om een precieze locatie te kiezen.");
      if (location) log.current({ message: "User selected a point location", newData: { source } });
    }

    // Own this instance for the lifetime of its container, including sidebar reopens.
    const host = document.createElement("div");
    container.current.appendChild(host);
    const search = new Search({
      view: mapView,
      container: host,
      allPlaceholder: "Zoek een locatie…",
      label: "Zoek een locatie",
      popupEnabled: false,
      resultGraphicEnabled: false,
      locationEnabled: false,
    });
    const click = mapView.on("click", (event) => {
      search.clear();
      select(event.mapPoint, "map");
    });
    const state = watch(() => search.viewModel.state, setStatus, { initial: true });
    const started = search.on("search-start", () => {
      setPointLocation(null);
      setMessage("");
    });
    const result = search.on("select-result", ({ result }) => {
      const geometry = result.feature?.geometry;
      select(geometry?.type === "point" ? geometry : null, "search");
    });
    const completed = search.on("search-complete", ({ numResults, errors }) => {
      setMessage(numResults ? "" : errors?.length
        ? "Zoeken is niet gelukt. Probeer het opnieuw of klik op de kaart."
        : "Geen locatie gevonden. Probeer een ander adres.");
    });
    const clear = search.on("search-clear", () => {
      if (fromSearch) setPointLocation(null);
      fromSearch = false;
      setMessage("");
    });
    return () => {
      click.remove();
      state.remove();
      started.remove();
      result.remove();
      completed.remove();
      clear.remove();
      search.destroy();
      host.remove();
    };
  }, [mapView]);

  return (
    <div className="space-y-2">
      <div className={enrichedAddPointLocationCardClass}>
        <span className={enrichedAddPointLocationPinClass}>
          <FiMapPin className="size-5" aria-hidden />
        </span>
        <p className={enrichedAddPointInstructionClass}>
          Klik op de kaart of zoek een locatie.
        </p>
      </div>
      <div ref={container} className={enrichedAddPointSearchShellClass} />
      <div role="status" className={enrichedAddPointStatusClass}>
        {!mapView ? "Kaart wordt geladen…" : status === "loading" ? "Zoekveld laden…"
          : status === "disabled" ? "Zoeken is momenteel niet beschikbaar."
          : status === "searching" ? "Locatie zoeken…" : message}
      </div>
    </div>
  );
}
