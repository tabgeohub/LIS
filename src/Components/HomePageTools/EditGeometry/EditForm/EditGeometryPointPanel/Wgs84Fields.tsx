import { getTransformedCoordinates } from "@helpers/ArcGISHelpers/getTransformedCoordinates";
import type { PointFormState } from "../helpers/pointForm";
import { parseFinite, toStr } from "./coords";

export default function Wgs84Fields({
  form,
  patch,
}: {
  form: PointFormState;
  patch: (p: Partial<PointFormState>) => void;
}) {
  return (
    <div className="border-t border-shell-border pt-1">
      <p className="mb-2 text-sm font-medium text-shell-label">
        WGS84 (breedte / lengte)
      </p>
      <div className="grid grid-cols-1 gap-2">
        <div>
          <label htmlFor="geometry-point-latitude" className="mb-1 block text-sm text-shell-label">
            Breedtegraad
          </label>
          <input
            id="geometry-point-latitude"
            type="text"
            inputMode="decimal"
            value={form.latitude}
            onChange={(e) => {
              const nextLatitude = e.target.value;
              const lonNum = parseFinite(form.longitude);
              const latNum = parseFinite(nextLatitude);

              if (lonNum != null && latNum != null) {
                const { x, y } = getTransformedCoordinates({ fromProjection: "WGS84", toProjection: "RD", x: lonNum, y: latNum
                 });
                patch({
                  latitude: nextLatitude,
                  xcoordinaat_rd: toStr(x),
                  ycoordinaat_rd: toStr(y),
                });
                return;
              }

              patch({ latitude: nextLatitude });
            }}
            className="inputClass w-full"
          />
        </div>
        <div>
          <label htmlFor="geometry-point-longitude" className="mb-1 block text-sm text-shell-label">
            Lengtegraad
          </label>
          <input
            id="geometry-point-longitude"
            type="text"
            inputMode="decimal"
            value={form.longitude}
            onChange={(e) => {
              const nextLongitude = e.target.value;
              const lonNum = parseFinite(nextLongitude);
              const latNum = parseFinite(form.latitude);

              if (lonNum != null && latNum != null) {
                const { x, y } = getTransformedCoordinates({ fromProjection: "WGS84", toProjection: "RD", x: lonNum, y: latNum
                 });
                patch({
                  longitude: nextLongitude,
                  xcoordinaat_rd: toStr(x),
                  ycoordinaat_rd: toStr(y),
                });
                return;
              }

              patch({ longitude: nextLongitude });
            }}
            className="inputClass w-full"
          />
        </div>
      </div>
    </div>
  );
}
