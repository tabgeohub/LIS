export type MapHealth = "loading" | "ready" | "basemapFailed" | "viewFailed" | "layersFailed";

export function resolveMapHealth(input: {
  fatal: boolean;
  showBasemap: boolean;
  basemapStatus: string | undefined;
  baseStatuses: string[];
  baseViewFailed: boolean;
  otherFailed: boolean;
  ready: boolean;
  timedOut: boolean;
  suspended: boolean;
  width: number;
  height: number;
}): MapHealth {
  if (input.fatal) return "viewFailed";
  if (input.showBasemap && (input.basemapStatus === "failed" || input.baseViewFailed || input.baseStatuses.includes("failed"))) return "basemapFailed";
  if (input.otherFailed) return "layersFailed";
  if (input.ready && (!input.showBasemap || (input.baseStatuses.length > 0 && input.baseStatuses.every((status) => status === "loaded")))) return "ready";
  if (input.timedOut && !input.suspended && input.width > 0 && input.height > 0) return "basemapFailed";
  return "loading";
}
