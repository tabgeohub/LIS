import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { Geometry } from "hooks/features";
import type { GeometryEditDraft } from "./helpers/types";
import {
  geometryTypeDutchLabel,
  selectOptionsWithFallback,
} from "./helpers/labels";
import EditFormHeader from "./EditFormHeader";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

export default function EditFormBody({
  geometry,
  draft,
  setDraft,
}: {
  geometry: Geometry;
  draft: GeometryEditDraft;
  setDraft: React.Dispatch<React.SetStateAction<GeometryEditDraft>>;
}) {
  const activities = useConstSelectOptions("activiteiten");
  const organizations = useConstSelectOptions("organisaties");

  const activiteitOptions = selectOptionsWithFallback(
    activities,
    draft.activiteit
  );
  const organisatieOptions = selectOptionsWithFallback(
    organizations,
    draft.organisatie
  );

  const typeLabel = geometryTypeDutchLabel(geometry.type);
  const pointCount = geometry.points?.length ?? 0;
  usePanelHelp(
    `${pointCount} punt${pointCount !== 1 ? "en" : ""}. Gebruik onderaan Punten bewerken om coördinaten per punt aan te passen.`
  );

  return (
    <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
      <EditFormHeader geometry={geometry} />

      <div className="space-y-3 rounded-card border border-shell-border bg-white p-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-shell-label">
            Type
          </label>
          <p className="rounded-control border border-shell-border bg-shell-ribbon px-2.5 py-2 text-sm text-shell-text">
            {typeLabel} ({geometry.type})
          </p>
        </div>

        <div>
          <label htmlFor="geometry-description" className="mb-1 block text-sm font-medium text-shell-label">
            Omschrijving
          </label>
          <input
            id="geometry-description"
            type="text"
            value={draft.omschrijving}
            onChange={(e) =>
              setDraft((d) => ({ ...d, omschrijving: e.target.value }))
            }
            className="inputClass w-full"
          />
        </div>

        <div>
          <label htmlFor="geometry-organization" className="mb-1 block text-sm font-medium text-shell-label">
            Organisatie
          </label>
          <select
            id="geometry-organization"
            value={draft.organisatie}
            onChange={(e) =>
              setDraft((d) => ({ ...d, organisatie: e.target.value }))
            }
            className={`inputClass w-full ${
              draft.organisatie ? "text-shell-text font-semibold" : "text-shell-caption"
            }`}
          >
            {organisatieOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="geometry-activity" className="mb-1 block text-sm font-medium text-shell-label">
            Activiteit
          </label>
          <select
            id="geometry-activity"
            value={draft.activiteit}
            onChange={(e) =>
              setDraft((d) => ({ ...d, activiteit: e.target.value }))
            }
            className={`inputClass w-full ${
              draft.activiteit ? "text-shell-text font-semibold" : "text-shell-caption"
            }`}
          >
            {activiteitOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="geometry-note" className="mb-1 block text-sm font-medium text-shell-label">
            Specifiek letten op
          </label>
          <textarea
            id="geometry-note"
            value={draft.specifiek_letten_op}
            onChange={(e) =>
              setDraft((d) => ({
                ...d,
                specifiek_letten_op: e.target.value,
              }))
            }
            rows={3}
            className="inputClass min-h-[4rem] w-full resize-y"
          />
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-shell-text">
            <input
              type="checkbox"
              checked={draft.vertrouwelijk}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  vertrouwelijk: e.target.checked,
                }))
              }
              className="checkboxClass"
            />
            Vertrouwelijk
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-shell-text">
            <input
              type="checkbox"
              checked={draft.herhalen}
              onChange={(e) =>
                setDraft((d) => ({ ...d, herhalen: e.target.checked }))
              }
              className="checkboxClass"
            />
            Herhalen
          </label>
        </div>

        {geometry.regio_id != null && (
          <div>
            <label className="mb-1 block text-sm font-medium text-shell-label">
              Regio
            </label>
            <p className="rounded-control border border-shell-border bg-shell-ribbon px-2.5 py-2 text-sm text-shell-text">
              {String(geometry.regio_id)}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
