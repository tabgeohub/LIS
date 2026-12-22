import type { PathPointType } from "hooks/zustand/ui";

export function buildPathPointDetailRows(point: PathPointType) {
  return [
    { label: "Vluchtnummer", value: point.vluchtnummer },
    { label: "Breedtegraad", value: point.latitude.toFixed(4) },
    { label: "Lengtegraad", value: point.longitude.toFixed(4) },
    { label: "Hoogte", value: `${point.altitude.toFixed(4)} m` },
    { label: "Snelheid", value: `${point.speed.toFixed(4)} u` },
    { label: "Rotatiehoek", value: `${point.rotationAngle.toFixed(4)}°` },
  ];
}
