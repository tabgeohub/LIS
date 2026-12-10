import type { PathPointType } from "hooks/zustand/ui";

function DetailRow(input: { label: string; value: string }) {
  return (
    <p className="grid grid-cols-2 gap-x-2 py-0.5">
      <span className="text-[12px] text-text-muted">{input.label}</span>
      <span className="text-[13px] font-semibold text-text">{input.value}</span>
    </p>
  );
}

export function PopupDetailsBody(input: { point: PathPointType }) {
  const p = input.point;
  return (
    <div className="mt-2">
      <DetailRow label="Vluchtnummer:" value={p.vluchtnummer} />
      <DetailRow label="Breedtegraad:" value={p.latitude.toFixed(4)} />
      <DetailRow label="Lengtegraad:" value={p.longitude.toFixed(4)} />
      <DetailRow label="Hoogte:" value={`${p.altitude.toFixed(4)} m`} />
      <DetailRow label="Snelheid:" value={`${p.speed.toFixed(4)} u`} />
      <DetailRow
        label="Rotatiehoek:"
        value={`${p.rotationAngle.toFixed(4)}°`}
      />
    </div>
  );
}
