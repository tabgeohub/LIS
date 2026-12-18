/**
 * Stable ribbon and navigation ids to the local SVG library in public/tabs-icons.
 * Lookup is by handler id, not by Dutch label text.
 */

export const LIS_ICON_ROOT = "/tabs-icons";

export const LIS_PAGE_ICONS = {
  creatie: "voorbereiding/voorbereiding-aandachtspunt-aanmaken.svg",
  voorbereiding: "navigation/tab-voorbereiding.svg",
  nabewerking: "navigation/tab-nabewerking.svg",
  tools: "navigation/tab-tools.svg",
  timeslider: "navigation/tab-timeslider.svg",
} as const;

export const LIS_ACTION_ICONS = {
  enrichedAddPoint: "voorbereiding/voorbereiding-aandachtspunt-aanmaken.svg",
  tekengereedschap: "voorbereiding/voorbereiding-tekengereedschap.svg",
  templateFlights: "voorbereiding/voorbereiding-vluchten-template.svg",
  flightPlan: "voorbereiding/voorbereiding-vluchtplan-aanmaken.svg",
  reuseFlightPlan: "voorbereiding/voorbereiding-vluchtplan-hergebruiken.svg",
  prepareFlightPlan: "voorbereiding/voorbereiding-vluchtplan-voorbereiding.svg",
  addPoint: "voorbereiding/voorbereiding-aandachtspunt-toevoegen.svg",
  removeFlightPlan: "voorbereiding/voorbereiding-vluchtplan-verwijderen.svg",
  viewPlan: "voorbereiding/voorbereiding-vluchtplan-informatie.svg",
  vluchtZoeken: "nabewerking/nabewerking-vluchten-zoeken.svg",
  waarnemings: "nabewerking/nabewerking-waarnemingsrapport.svg",
  vluchtplanStatus: "nabewerking/nabewerking-vluchtplan-status.svg",
  emailijst: "tools/tools-emaillijst-bewerken.svg",
  verwijderen: "tools/tools-aandachtspunten-verwijderen.svg",
  startgebied: "tools/tools-startgebied.svg",
  exporteer: "tools/tools-exporteer-kaart.svg",
  editGeometry: "tools/tools-geometrie-bewerken.svg",
  aandachtspuntenFilteren: "shared/filter-aandachtspunten.svg",
  herstelFilter: "shared/filter-herstel.svg",
  editPoint: "shared/point-edit.svg",
  viewPointDetails: "map-controls/map-legend.svg",
  deleteGeometry: "shared/geometry-delete.svg",
} as const;

export const LIS_MAP_CONTROL_ICONS = {
  zoomIn: "map-controls/map-zoom-in.svg",
  zoomOut: "map-controls/map-zoom-out.svg",
  layers: "map-controls/map-layers.svg",
  basemap: "map-controls/map-basemap.svg",
  fullscreen: "map-controls/map-fullscreen.svg",
  legend: "map-controls/map-legend.svg",
  panelToggle: "map-controls/map-panel-toggle.svg",
  ribbonCollapse: "map-controls/ribbon-collapse.svg",
} as const;

export type LisPageId = keyof typeof LIS_PAGE_ICONS;
export type LisActionId = keyof typeof LIS_ACTION_ICONS;
export type LisMapControlId = keyof typeof LIS_MAP_CONTROL_ICONS;

/** One-shot tools. They must not stay visually selected after the click. */
export const RIBBON_ACTION_ONLY_IDS = new Set<string>([
  "herstelFilter",
  "startgebied",
  "exporteer",
  "uploaden",
  "bevragen",
]);

/** Tools whose existing flow deletes data. Confirmation stays in the panel. */
export const RIBBON_DESTRUCTIVE_IDS = new Set<string>([
  "removeFlightPlan",
  "verwijderen",
]);

export function isPersistentRibbonTool(id: string): boolean {
  return !RIBBON_ACTION_ONLY_IDS.has(id);
}

export function isDestructiveRibbonTool(id: string): boolean {
  return RIBBON_DESTRUCTIVE_IDS.has(id);
}

export function lisIconPublicUrl(relativePath: string): string {
  return `${LIS_ICON_ROOT}/${relativePath}`;
}

export function lisIconRelativePathForId(id: string): string | undefined {
  if (id in LIS_ACTION_ICONS) {
    return LIS_ACTION_ICONS[id as LisActionId];
  }
  if (id in LIS_PAGE_ICONS) {
    return LIS_PAGE_ICONS[id as LisPageId];
  }
  return undefined;
}

export function lisIconUrlForId(id: string): string | undefined {
  const relativePath = lisIconRelativePathForId(id);
  return relativePath ? lisIconPublicUrl(relativePath) : undefined;
}
