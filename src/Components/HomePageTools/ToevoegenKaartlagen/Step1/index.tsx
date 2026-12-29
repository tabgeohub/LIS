import { useState } from "react";
import Buttons from "./Buttons";

export default function Step1() {
  const [kaartlagen, setKaartlagen] = useState("");
  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="thin-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto p-3 text-sm text-shell-text">
        <div className="space-y-2 rounded-card border border-shell-border bg-white p-3">
          <p>
            Zoek naar een mapserrice binnen de door de beheerder ingestelde service
            connecties. Voer (een gedeelte van) de naam in en klik op Zoeken. U kunt
            ook een geldige mapservice URL invoeren
          </p>
          <p className="break-all text-shell-label">
            (https://servicenaam/arcgis/rest/services/foldernaam/mapservicenaam/MapServer)
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="kaartlagen-zoeken" className="labelClass">
            Zoeken naar kaartlagen
          </label>
          <input
            id="kaartlagen-zoeken"
            value={kaartlagen}
            onChange={(e) => setKaartlagen(e.target.value)}
            className="inputClass !min-h-10 w-full"
          />
          <p className="text-sm text-shell-label">
            HTTP lagen worden niet opgenomen in de zoekresultaten als de viewer
            via HTTPS wordt aangeboden.
          </p>
        </div>
      </div>

      <Buttons />
    </div>
  );
}
