import { getTransformedCoordinates } from "@helpers/ArcGISHelpers/getTransformedCoordinates";
import type { PointFormState } from "../helpers/pointForm";
import { parseFinite, toStr } from "./coords";

export default function RdFields({
  form,
  patch,
}: {
  form: PointFormState;
  patch: (p: Partial<PointFormState>) => void;
}) {
  return (
    <div className="border-t border-shell-border pt-1">
      <p className="mb-2 text-sm font-medium text-shell-label">RD (X / Y)</p>
      <div className="grid grid-cols-1 gap-2">
        <div>
          <label htmlFor="geometry-point-x" className="mb-1 block text-sm text-shell-label">X</label>
          <input
            id="geometry-point-x"
            type="text"
            inputMode="decimal"
            value={form.xcoordinaat_rd}
            onChange={(e) => {
              const nextX = e.target.value;
              const xNum = parseFinite(nextX);
              const yNum = parseFinite(form.ycoordinaat_rd);

              if (xNum != null && yNum != null) {
                const { x: lon, y: lat } = getTransformedCoordinates({ fromProjection: "RD", toProjection: "WGS84", x: xNum, y: yNum
                 });
                patch({
                  xcoordinaat_rd: nextX,
                  longitude: toStr(lon),
                  latitude: toStr(lat),
                });
                return;
              }

              patch({ xcoordinaat_rd: nextX });
            }}
            className="inputClass w-full"
          />
        </div>
        <div>
          <label htmlFor="geometry-point-y" className="mb-1 block text-sm text-shell-label">Y</label>
          <input
            id="geometry-point-y"
            type="text"
            inputMode="decimal"
            value={form.ycoordinaat_rd}
            onChange={(e) => {
              const nextY = e.target.value;
              const xNum = parseFinite(form.xcoordinaat_rd);
              const yNum = parseFinite(nextY);

              if (xNum != null && yNum != null) {
                const { x: lon, y: lat } = getTransformedCoordinates({ fromProjection: "RD", toProjection: "WGS84", x: xNum, y: yNum
                 });
                patch({
                  ycoordinaat_rd: nextY,
                  longitude: toStr(lon),
                  latitude: toStr(lat),
                });
                return;
              }

              patch({ ycoordinaat_rd: nextY });
            }}
            className="inputClass w-full"
          />
        </div>
      </div>
    </div>
  );
}
