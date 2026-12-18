import type { FlightPlanType, EnrichedPointType } from "Types";
import type { Geometry } from "hooks/features";
import type { FlightPlanFormFieldValues } from "hooks/zustand/shared/flightPlanFormFields";

function sameIds(a: number[], b: number[]) {
  const left = new Set(a);
  const right = new Set(b);
  return left.size === right.size && Array.from(left).every((id) => right.has(id));
}

export function hasViewPlanChanges(input: {
  plan: FlightPlanType | null;
  fields: FlightPlanFormFieldValues;
  points: EnrichedPointType[];
  geometries: Geometry[];
}) {
  const { plan, fields, points, geometries } = input;
  if (!plan) return false;
  return fields.omschrijving !== (plan.omschrijving ?? "") ||
    fields.waarnemer !== (plan.waarnemer ?? "") ||
    fields.piloot !== (plan.piloot ?? "") ||
    fields.datum !== (plan.datum ?? "").split("T")[0] ||
    fields.geplandeVliegduur !== (plan.vliegduur ?? "") ||
    fields.typeLuchtvaartuig !== (plan.luchtvaartuig ?? "") ||
    Number(fields.aantalPassagiers ?? 0) !== Number(plan.passagiers ?? 0) ||
    fields.doelEnHoofdthema !== (plan.hoofdthema ?? "") ||
    fields.aanvullendeInfo !== (plan.aanvullende ?? "") ||
    !sameIds(
      [...points.map((p) => p.id), ...geometries.flatMap((g) => g.points.map((p) => p.id))],
      [...plan.points.map((p) => p.id), ...(plan.geometries ?? []).flatMap((g) => g.points.map((p) => p.id))]
    ) ||
    !sameIds(geometries.map((g) => g.id), (plan.geometries ?? []).map((g) => g.id));
}

export function confirmDiscardViewPlanChanges(input: Parameters<typeof hasViewPlanChanges>[0]) {
  return !hasViewPlanChanges(input) ||
    window.confirm("Er zijn niet-opgeslagen wijzigingen. Wil je deze verwijderen?");
}
