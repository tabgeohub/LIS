import { useId, useLayoutEffect, useRef, useState } from "react";
import { useContent } from "hooks/useContent";
import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import { LIS_ACTION_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";
import { canPlaceTemplateNameIconBesideField } from "../../templateFlightStep1Actions";
import {
  templateFlightStep1BodyClass,
  templateFlightStep1CardClass,
  templateFlightStep1ErrorClass,
  templateFlightStep1FieldBlockClass,
  templateFlightStep1FieldClass,
  templateFlightStep1FooterClass,
  templateFlightStep1IconTileClass,
  templateFlightStep1LabelClass,
  templateFlightStep1RowClass,
  templateFlightStep1ShellClass,
} from "../../templateFlightStep1Chrome";
import Buttons from "./Buttons";

const TEMPLATE_NAME_CARD_PADDING_PX = 24;

export default function Step1({
  name,
  setName,
}: {
  name: string;
  setName: (value: string) => void;
}) {
  const content = useContent();
  const fieldId = useId();
  const errorId = useId();
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardInnerWidth, setCardInnerWidth] = useState(0);
  const [createError, setCreateError] = useState<string | null>(null);
  const iconBesideField = canPlaceTemplateNameIconBesideField(cardInnerWidth);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const updateWidth = () => {
      setCardInnerWidth(
        Math.max(0, card.clientWidth - TEMPLATE_NAME_CARD_PADDING_PX)
      );
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={templateFlightStep1ShellClass}>
      <div className={templateFlightStep1BodyClass}>
        <div ref={cardRef} className={templateFlightStep1CardClass}>
          <div
            className={`${templateFlightStep1RowClass} ${
              iconBesideField ? "items-start" : "flex-col items-start"
            }`}
          >
            <span className={templateFlightStep1IconTileClass}>
              <LisIcon
                relativePath={LIS_ACTION_ICONS.templateFlights}
                className="size-6"
              />
            </span>
            <div className={templateFlightStep1FieldBlockClass}>
              <label htmlFor={fieldId} className={templateFlightStep1LabelClass}>
                {content.voorbereiding.vluchtenTemplate.step1.text}
                <span className="text-text-disabled"> *</span>
              </label>
              <input
                id={fieldId}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (createError) setCreateError(null);
                }}
                type="text"
                className={templateFlightStep1FieldClass}
                placeholder={
                  content.voorbereiding.vluchtenTemplate.step1.placeholder
                }
                required
                aria-invalid={createError ? true : undefined}
                aria-describedby={createError ? errorId : undefined}
              />
            </div>
          </div>
          {createError && (
            <p id={errorId} role="alert" className={templateFlightStep1ErrorClass}>
              {createError}
            </p>
          )}
        </div>
      </div>

      <div className={templateFlightStep1FooterClass}>
        <Buttons name={name} onCreateError={setCreateError} />
      </div>
    </div>
  );
}
