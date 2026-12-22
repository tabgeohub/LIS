import {
  addToPlanBodyClass,
  addToPlanChoiceListClass,
  addToPlanChoiceRowClass,
  addToPlanFooterClass,
  addToPlanLegendClass,
  addToPlanQuestionCardClass,
} from "./addToPlanQuestionChrome";

export default function AddToPlanQuestionStep({
  question,
  yesLabel,
  noLabel,
  nextLabel,
  cancelLabel,
  answer,
  onAnswerChange,
  onNext,
  onCancel,
  radioName = "addToPlan",
  showQuestion = true,
}: {
  question: string;
  yesLabel: string;
  noLabel: string;
  nextLabel: string;
  cancelLabel: string;
  answer: string;
  onAnswerChange: (value: "radio1" | "radio2") => void;
  onNext: () => void;
  onCancel: () => void;
  radioName?: string;
  showQuestion?: boolean;
}) {
  const yesId = `${radioName}-yes`;
  const noId = `${radioName}-no`;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className={addToPlanBodyClass}>
        <fieldset className={addToPlanQuestionCardClass}>
          {showQuestion ? (
            <legend className={addToPlanLegendClass}>{question}</legend>
          ) : (
            <legend className="sr-only">{question}</legend>
          )}

          <div className={addToPlanChoiceListClass}>
            <label
              htmlFor={yesId}
              className={addToPlanChoiceRowClass(answer === "radio1")}
            >
              <input
                onChange={() => onAnswerChange("radio1")}
                checked={answer === "radio1"}
                type="radio"
                id={yesId}
                name={radioName}
                className="size-4 accent-primary"
              />
              {yesLabel}
            </label>

            <label
              htmlFor={noId}
              className={addToPlanChoiceRowClass(answer === "radio2")}
            >
              <input
                onChange={() => onAnswerChange("radio2")}
                checked={answer === "radio2"}
                type="radio"
                id={noId}
                name={radioName}
                className="size-4 accent-primary"
              />
              {noLabel}
            </label>
          </div>
        </fieldset>
      </div>

      <div className={addToPlanFooterClass}>
        <button type="button" onClick={onNext} className="primary-button">
          {nextLabel}
        </button>

        <button type="button" onClick={onCancel} className="quiet-button">
          {cancelLabel}
        </button>
      </div>
    </div>
  );
}
