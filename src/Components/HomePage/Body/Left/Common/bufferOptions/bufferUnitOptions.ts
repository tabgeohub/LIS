export const BUFFER_UNIT_OPTIONS = [
  { value: "kilometers", label: "Kilometers (km)" },
  { value: "feet", label: "Voet (ft)" },
  { value: "yards", label: "Yards (yd)" },
  { value: "meters", label: "Meters (m)" },
  { value: "miles", label: "Mijlen (mi)" },
  { value: "nautical-miles", label: "Zeemijlen (NM)" },
] as const;

export type BufferUnitOptionValue = (typeof BUFFER_UNIT_OPTIONS)[number]["value"];
