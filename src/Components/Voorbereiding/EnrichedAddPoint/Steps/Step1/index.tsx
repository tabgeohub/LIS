import { FiCheckCircle, FiEdit2, FiMapPin } from "react-icons/fi";
import { TbGridDots } from "react-icons/tb";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useEnrichedPointState } from "../../state/useEnrichedPointState";
import { hasLocation } from "../../helpers/pointLocation";
import CoordinatesInput from "../Step2/CoordinatesInput";
import MapLocation from "./MapLocation";
import {
  enrichedAddPointBodyClass,
  enrichedAddPointFooterClass,
  enrichedAddPointSelectedClass,
  enrichedAddPointSelectedSummaryClass,
  enrichedAddPointShellClass,
  enrichedAddPointTileClass,
  enrichedAddPointTileIdleClass,
  enrichedAddPointTileSelectedClass,
  enrichedAddPointWarningClass,
} from "../../enrichedAddPointChrome";

const methods = [
  { step: 1, label: "Op de kaart", Icon: FiMapPin },
  { step: 2, label: "Coördinaten", Icon: TbGridDots },
];

export default function Step1({ handleCancel, nearPoint }: {
  handleCancel: () => void;
  nearPoint: boolean;
}) {
  const point = useEnrichedPointState();
  const { common } = useContent();
  const logAction = useLogAction();
  const valid = hasLocation(point) && !nearPoint;
  const mapMode = point.step === 1;
  usePanelHelp([
    "Klik op de kaart, kies een zoekresultaat of voer RD- of WGS84-coördinaten in.",
    "Houd minstens 50 meter afstand van een ander aandachtspunt.",
    "Controleer de locatie en kies Volgende om de gegevens in te vullen.",
  ]);

  function next() {
    if (!valid) return;
    point.setStep(3);
    logAction({ message: "User confirmed point location", newData: {
      latitude: point.latitude, longitude: point.longitude,
    } });
  }

  return (
    <div className={enrichedAddPointShellClass}>
      <div className={enrichedAddPointBodyClass}>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-semibold text-shell-text">Locatie bepalen</legend>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,124px),1fr))] gap-2">
            {methods.map(({ step, label, Icon }) => (
              <button
                key={step}
                type="button"
                aria-pressed={point.step === step}
                onClick={() => point.setStep(step)}
                className={`${enrichedAddPointTileClass} ${
                  point.step === step
                    ? enrichedAddPointTileSelectedClass
                    : enrichedAddPointTileIdleClass
                }`}
              >
                <Icon aria-hidden className="size-[18px] shrink-0 text-primary" />
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        {mapMode ? <MapLocation /> : <CoordinatesInput nearPoint={nearPoint} />}

        <div role="status" aria-live="polite">
          {nearPoint && (
            <p className={enrichedAddPointWarningClass}>
              Er ligt al een aandachtspunt binnen 50 meter. Kies een andere locatie.
            </p>
          )}
          {valid && (
            <div className={`flex flex-wrap items-center gap-2 ${enrichedAddPointSelectedClass}`}>
              <FiCheckCircle aria-hidden className="size-4 shrink-0 text-primary-dark" />
              <div className="min-w-0 flex-1 basis-40">
                <p className="text-sm font-semibold leading-[22px] text-shell-text">Locatie gekozen</p>
                <p className={enrichedAddPointSelectedSummaryClass}>
                  {mapMode || point.coordinateSystem === "WGS84"
                    ? `RD · X ${point.xCoord.toFixed(2)} · Y ${point.yCoord.toFixed(2)}`
                    : `WGS84 · ${point.latitude.toFixed(6)}°, ${point.longitude.toFixed(6)}°`}
                </p>
              </div>
              {mapMode && <button type="button" className="quiet-button gap-1.5 !px-1 !text-primary-dark"
                onClick={() => point.setStep(2)}>
                <FiEdit2 aria-hidden /> Wijzigen
              </button>}
            </div>
          )}
        </div>
      </div>
      <div className={enrichedAddPointFooterClass}>
        <button type="button" className="quiet-button" onClick={() => {
          logAction({ message: "User cancelled point creation" });
          handleCancel();
        }}>{common.annuleren}</button>
        <button type="button" className="primary-button" disabled={!valid} onClick={next}>{common.volgende}</button>
      </div>
    </div>
  );
}
