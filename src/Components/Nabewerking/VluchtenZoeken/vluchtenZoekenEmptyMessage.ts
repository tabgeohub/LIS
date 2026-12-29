export function vluchtenZoekenEmptyMessage({
  hasSourcePlans,
  hasActiveFilter,
  noPlans,
  noFilteredPlans,
}: {
  hasSourcePlans: boolean;
  hasActiveFilter: boolean;
  noPlans: string;
  noFilteredPlans: string;
}) {
  if (hasSourcePlans && hasActiveFilter) return noFilteredPlans;
  return noPlans;
}
