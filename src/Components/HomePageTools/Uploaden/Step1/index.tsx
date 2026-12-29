import { useState } from "react";

const SUPPORTED_FORMATS =
  ".csv, .xlsx, .kml, .shp, .gpx, of een .zip met een file geodatabase of shapefiles";

const ACCEPTED_EXTENSIONS = [".csv", ".xlsx", ".kml", ".shp", ".gpx", ".zip"];

function fileExtension(name: string) {
  const index = name.lastIndexOf(".");
  return index >= 0 ? name.slice(index).toLowerCase() : "";
}

export default function Step1() {
  const [selectedFile, setSelectedFile] = useState("");
  const [fileError, setFileError] = useState("");

  return (
    <div className="space-y-4 text-sm text-shell-text">
      <div className="space-y-3 rounded-card border border-shell-border bg-white p-3">
        <p>
          Kies bestanden om te uploaden vanaf uw computer om deze tijdelijk
          beschikbaar te maken op de kaart.
        </p>
        <p>
          <span className="font-semibold text-shell-text">
            Ondersteunde bestandsformaten:{" "}
          </span>
          {SUPPORTED_FORMATS}
        </p>
      </div>

      <div className="rounded-card border border-[#FDE68A] bg-[#FFFBEB] p-3 text-sm leading-[22px] text-[#78350F]">
        <p>
          <span className="font-semibold">Opmerking: </span>
          Grote of complexe ruimtelijke gegevens kunnen de browserperformance
          beïnvloeden.
        </p>
      </div>

      <div className="space-y-1">
        <label htmlFor="upload-file" className="labelClass">
          Bestand uploaden
        </label>
        <input
          type="file"
          id="upload-file"
          accept=".csv,.xlsx,.kml,.shp,.gpx,.zip"
          className="inputClass !min-h-10 w-full"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) {
              setSelectedFile("");
              setFileError("");
              return;
            }

            setSelectedFile(file.name);
            setFileError(
              ACCEPTED_EXTENSIONS.includes(fileExtension(file.name))
                ? ""
                : "Dit bestandstype wordt niet ondersteund."
            );
          }}
        />
        {selectedFile ? (
          <p className="text-sm text-shell-label">Gekozen bestand: {selectedFile}</p>
        ) : null}
        {fileError ? (
          <p className="text-sm text-shell-danger" role="alert">
            {fileError}
          </p>
        ) : null}
      </div>
    </div>
  );
}
