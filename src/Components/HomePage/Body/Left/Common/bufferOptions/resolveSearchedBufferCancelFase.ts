const SEARCHED_BUFFER_RETURN_FASES = new Set(["all", "points", "flightPlans"]);

export function resolveSearchedBufferCancelFase(
  returnFase: string | undefined
): string {
  if (returnFase && SEARCHED_BUFFER_RETURN_FASES.has(returnFase)) {
    return returnFase;
  }
  return "all";
}
