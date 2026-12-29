const POINT_DETAIL_FIELD_LABELS: Record<string, string> = {
  omschrijving: "Omschrijving",
  regio_id: "Regio",
  xcoordinaat_rd: "X (RD)",
  ycoordinaat_rd: "Y (RD)",
  latitude: "Breedtegraad",
  longitude: "Lengtegraad",
  herhalen: "Herhalen",
  vertrouwelijk: "Vertrouwelijk",
  user_id: "Gebruiker",
  activiteit_id: "Activiteit",
  organisatie_id: "Organisatie",
  specifiek_letten_op: "Specifiek letten op",
  datum: "Aanmaakdatum",
};

export function pointDetailFieldLabel(field: string) {
  return POINT_DETAIL_FIELD_LABELS[field] ?? field;
}

export function formatPointDetailValue(field: string, value: unknown) {
  if (field === "herhalen" || field === "vertrouwelijk") {
    return value === 1 || value === "1" || value === true ? "Ja" : "Nee";
  }
  if (value == null || value === "") return "—";
  return String(value);
}
