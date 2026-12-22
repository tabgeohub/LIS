export function resolveSearchedBufferSources(target: string): {
  includePoints: boolean;
  includePlans: boolean;
} {
  return {
    includePoints: target !== "flightPlans",
    includePlans: target !== "points",
  };
}
