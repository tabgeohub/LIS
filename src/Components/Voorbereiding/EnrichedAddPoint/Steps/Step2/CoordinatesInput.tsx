import { useState } from "react";
import type { SpatialReference } from "Types";
import { FiCrosshair } from "react-icons/fi";
import { useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { hasLocation, parseCoordinate, resolveLocation } from "../../helpers/pointLocation";
import { setPointLocation, useEnrichedPointState } from "../../state/useEnrichedPointState";
import {
  enrichedAddPointCoordinateCardClass,
  enrichedAddPointCoordinateFieldClass,
  enrichedAddPointCoordinateLabelClass,
  enrichedAddPointCoordinatePairClass,
  enrichedAddPointErrorClass,
} from "../../enrichedAddPointChrome";

function coordinateText(system: SpatialReference) {
  const location = useEnrichedPointState.getState();
  if (!hasLocation(location)) return ["", ""];
  const rd = system === "RD";
  const pair = rd ? [location.xCoord, location.yCoord] : [location.longitude, location.latitude];
  return pair.map((value) => String(Number(value.toFixed(rd ? 3 : 7))));
}

export default function CoordinatesInput({ nearPoint }: { nearPoint: boolean }) {
  const { mapView } = useMapViewState();
  const location = useEnrichedPointState();
  const { coordinateSystem, setCoordinateSystem } = location;
  const [values, setValues] = useState(() => coordinateText(coordinateSystem));
  const [navigationError, setNavigationError] = useState(false);
  const labels = useContent().voorbereiding.aandachtspuntAanmaken.step3;
  const rd = coordinateSystem === "RD";
  const valid = hasLocation(location);
  const invalid = values.every((value) => value.trim()) && !valid;

  function edit(index: number, value: string) {
    const next = [...values];
    next[index] = value;
    setValues(next);
    setNavigationError(false);
    setPointLocation(resolveLocation(coordinateSystem, parseCoordinate(next[0]), parseCoordinate(next[1])));
  }

  async function showOnMap() {
    if (!valid || nearPoint || !mapView) return;
    setNavigationError(false);
    try {
      await mapView.goTo({ center: [location.longitude, location.latitude], zoom: 15 });
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNavigationError(true);
    }
  }

  return (
    <div className={enrichedAddPointCoordinateCardClass}>
      <label className="flex min-w-0 w-full flex-col items-stretch gap-1">
        <span className={`labelClass ${enrichedAddPointCoordinateLabelClass}`}>
          {labels.Coördinatensysteem}
        </span>
        <select
          className={enrichedAddPointCoordinateFieldClass}
          value={coordinateSystem}
          onChange={(event) => {
            const system = event.target.value as SpatialReference;
            setValues(coordinateText(system));
            setCoordinateSystem(system);
            setNavigationError(false);
          }}
        >
          <option value="RD">RD</option>
          <option value="WGS84">WGS84</option>
        </select>
      </label>
      <div className={enrichedAddPointCoordinatePairClass}>
        {(rd ? ["X (m)", "Y (m)"] : ["Lengtegraad (°)", "Breedtegraad (°)"]).map((label, index) => (
          <label className="flex min-w-0 flex-col items-stretch gap-1" key={label}>
            <span className={`labelClass ${enrichedAddPointCoordinateLabelClass}`}>{label}</span>
            <input
              type="text"
              inputMode="decimal"
              autoComplete="off"
              aria-invalid={invalid}
              className={enrichedAddPointCoordinateFieldClass}
              value={values[index]}
              onChange={(event) => edit(index, event.target.value)}
            />
          </label>
        ))}
      </div>
      {invalid && (
        <p role="alert" className={enrichedAddPointErrorClass}>
          {rd ? "Vul geldige X- en Y-coördinaten in." : "Gebruik een lengtegraad van −180 tot 180 en een breedtegraad van −90 tot 90."}
        </p>
      )}
      <button type="button" className="quiet-button gap-2 !px-1 enabled:text-primary-dark"
        disabled={!valid || nearPoint || !mapView} onClick={showOnMap}>
        <FiCrosshair aria-hidden className="size-4" /> Toon op kaart
      </button>
      {navigationError && (
        <p role="alert" className={enrichedAddPointErrorClass}>
          De kaart kon niet naar deze locatie gaan. Probeer het opnieuw.
        </p>
      )}
    </div>
  );
}
