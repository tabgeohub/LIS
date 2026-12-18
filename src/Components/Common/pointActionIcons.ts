import { LIS_ACTION_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";

export const pointActionIcons = {
  edit: LIS_ACTION_ICONS.editPoint,
  delete: LIS_ACTION_ICONS.verwijderen,
  observations: LIS_ACTION_ICONS.waarnemings,
  addToPlan: LIS_ACTION_ICONS.addPoint,
  details: LIS_ACTION_ICONS.viewPointDetails,
} as const;
