type PlanLabel = {
  vluchtnummer?: string | null;
  omschrijving?: string | null;
};

type PlanWithPoints = {
  id: number;
  points: Array<{ id: number }>;
};

export function formatAddToPlanDestination(plan: PlanLabel | null | undefined) {
  const number = plan?.vluchtnummer?.trim();
  if (number) return number;
  const name = plan?.omschrijving?.trim();
  if (name) return name;
  return "Vluchtplan";
}

export function formatAddToPlanSuccessMessage(
  plan: PlanLabel | null | undefined
) {
  return `Aandachtspunt(en) is/zijn toegevoegd aan vluchtplan '${formatAddToPlanDestination(plan)}'.`;
}

export function formatAddToPlanPointCount(count: number) {
  if (count <= 0) return "Er zijn nog geen aandachtspunten geselecteerd.";
  if (count === 1) return "Er is 1 aandachtspunt geselecteerd.";
  return `Er zijn ${count} aandachtspunten geselecteerd.`;
}

export function filterPlansWithoutPoint<T extends PlanWithPoints>(
  plans: T[],
  pointId: number | null | undefined
) {
  if (typeof pointId !== "number") return plans;
  return plans.filter(
    (plan) => !plan.points.flatMap((point) => point.id).includes(pointId)
  );
}
