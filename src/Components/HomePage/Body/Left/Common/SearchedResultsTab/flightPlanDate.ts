import dayjs from "dayjs";
import "dayjs/locale/nl";

export function formatFlightPlanDate(input: string) {
  const date = dayjs(input).locale("nl");
  if (!date.isValid()) return input;
  return date.format("D MMM YYYY").replace(".", "");
}
