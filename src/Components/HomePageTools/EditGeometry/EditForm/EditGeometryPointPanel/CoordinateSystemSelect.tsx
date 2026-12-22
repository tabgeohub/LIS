import type { SpatialReference } from "Types";

export default function CoordinateSystemSelect({
  coordinateSystem,
  setCoordinateSystem,
}: {
  coordinateSystem: SpatialReference;
  setCoordinateSystem: (value: SpatialReference) => void;
}) {
  return (
    <div>
      <label htmlFor="geometry-coordinate-system" className="mb-1 block text-sm font-medium text-shell-label">
        Coördinatensysteem
      </label>
      <select
        id="geometry-coordinate-system"
        className="inputClass w-full"
        value={coordinateSystem}
        onChange={(e) => setCoordinateSystem(e.target.value as SpatialReference)}
      >
        <option value="RD">RD</option>
        <option value="WGS84">WGS84</option>
      </select>
    </div>
  );
}
