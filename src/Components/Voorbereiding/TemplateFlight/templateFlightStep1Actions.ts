const TEMPLATE_NAME_ICON_PX = 40;
const TEMPLATE_NAME_ICON_GAP_PX = 12;
const TEMPLATE_NAME_LABEL_MIN_PX = 180;
const TEMPLATE_NAME_CREATE_FALLBACK =
  "Het aanmaken van het vluchten-template is mislukt. Probeer het opnieuw.";

export function canPlaceTemplateNameIconBesideField(innerWidthPx: number) {
  return (
    innerWidthPx >=
    TEMPLATE_NAME_ICON_PX + TEMPLATE_NAME_ICON_GAP_PX + TEMPLATE_NAME_LABEL_MIN_PX
  );
}

export function isTemplateNameNextDisabled(name: string, loading: boolean) {
  return name.trim() === "" || loading;
}

export function applyTemplateNameCreateOutcome(input: {
  name: string;
  ok: boolean;
  error?: string | null;
}) {
  if (input.ok) {
    return { name: input.name, error: null, advanced: true };
  }

  return {
    name: input.name,
    error: input.error?.trim() || TEMPLATE_NAME_CREATE_FALLBACK,
    advanced: false,
  };
}
