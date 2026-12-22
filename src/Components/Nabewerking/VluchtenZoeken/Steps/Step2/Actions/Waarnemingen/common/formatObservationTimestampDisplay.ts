const ISO_TIMESTAMP =
  /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/;

/** Show a stored timestamp in Dutch order without converting its clock values. */
export function formatObservationTimestampDisplay(
  value?: string | null
): string {
  const raw = value?.trim();
  if (!raw) return "-";

  const match = raw.match(ISO_TIMESTAMP);
  if (!match) return "-";

  const [, year, month, day, hour, minute, second] = match;
  const date = `${day}-${month}-${year}`;
  if (!hour || !minute) return date;

  return second
    ? `${date} ${hour}:${minute}:${second}`
    : `${date} ${hour}:${minute}`;
}
