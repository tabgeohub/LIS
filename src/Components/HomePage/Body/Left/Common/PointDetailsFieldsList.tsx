import { EnrichedPointType } from "Types";
import { POINT_CORE_IDENTITY_KEYS } from "helpers/points/pointCoreIdentityKeys";
import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import {
  formatPointDetailValue,
  pointDetailFieldLabel,
} from "./pointDetailFieldLabels";

const POINT_DETAIL_EXTRA_FIELDS = [
  "herhalen",
  "vertrouwelijk",
  "user_id",
  "activiteit_id",
  "organisatie_id",
  "specifiek_letten_op",
  "datum",
] as const;

const POINT_DETAIL_FIELDS = [
  ...POINT_CORE_IDENTITY_KEYS,
  ...POINT_DETAIL_EXTRA_FIELDS,
] as const;

function optionLabel(
  options: { label: string; value: string }[],
  value: unknown
) {
  if (value == null || value === "") return "";
  return options.find((option) => option.value === String(value))?.label ?? "";
}

/** Shared field list renderer for point detail side panels. */
export default function PointDetailsFieldsList({
  point,
}: {
  point: EnrichedPointType | undefined;
}) {
  const activities = useConstSelectOptions("activiteiten");
  const organizations = useConstSelectOptions("organisaties");
  const regions = useConstSelectOptions("regios");

  return (
    <dl className="space-y-2">
      {POINT_DETAIL_FIELDS.map((field) => {
        const raw = point?.[field];
        let value = formatPointDetailValue(field, raw);

        if (field === "activiteit_id") {
          value = optionLabel(activities, raw) || value;
        } else if (field === "organisatie_id") {
          value = optionLabel(organizations, raw) || value;
        } else if (field === "regio_id") {
          value = point?.region || optionLabel(regions, raw) || value;
        } else if (field === "user_id" && point?.aanmaker) {
          value = point.aanmaker;
        } else if (
          field === "latitude" ||
          field === "longitude" ||
          field === "xcoordinaat_rd" ||
          field === "ycoordinaat_rd"
        ) {
          value = raw == null || raw === "" ? "—" : String(raw);
        }

        return (
          <div key={field}>
            <dt className="text-sm font-medium text-shell-label">
              {pointDetailFieldLabel(field)}
            </dt>
            <dd
              className={`break-words text-sm text-shell-text ${
                field === "latitude" ||
                field === "longitude" ||
                field === "xcoordinaat_rd" ||
                field === "ycoordinaat_rd"
                  ? "tabular-nums"
                  : ""
              }`}
            >
              {value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
