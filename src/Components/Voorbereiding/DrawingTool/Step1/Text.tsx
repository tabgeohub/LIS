import { TbClick } from "react-icons/tb";
import {
  drawingToolErrorClass,
  drawingToolInstructionClass,
} from "../drawingToolChrome";

export default function Text({
  selectedTool,
  hasGraphics,
  status,
}: {
  selectedTool: "line" | "polygon" | null;
  hasGraphics: boolean;
  status: "loading" | "ready" | "failed";
}) {
  const minimum = selectedTool === "line" ? "twee" : "drie";

  return (
    <div role="status" className={drawingToolInstructionClass}>
      {status === "failed" ? (
        <p className={drawingToolErrorClass}>
          Tekenen is niet gelukt. Kies de vorm opnieuw.
        </p>
      ) : selectedTool && status === "loading" ? (
        <p>Tekengereedschap laden…</p>
      ) : selectedTool ? (
        <p className="flex items-start gap-2">
          <TbClick aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            Plaats minstens {minimum} punten op de kaart. Dubbelklik op het laatste punt om af te ronden.
          </span>
        </p>
      ) : hasGraphics ? (
        <p>Kies een vorm om verder te tekenen of sla je tekeningen op.</p>
      ) : null}
    </div>
  );
}
