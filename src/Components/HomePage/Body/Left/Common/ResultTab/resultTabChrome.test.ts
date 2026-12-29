import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  resultTabEmptyClass,
  resultTabHeadingClass,
  resultTabIconButtonClass,
  resultTabListClass,
  resultTabListFrameClass,
  resultTabPopupClass,
  resultTabRowClass,
  resultTabShellClass,
} from "./resultTabChrome";
import {
  formatPointDetailValue,
  pointDetailFieldLabel,
} from "../pointDetailFieldLabels";

const srcRoot = path.resolve(__dirname, "../../../../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Resultaten list chrome", () => {
  it("uses a panel shell with one scrolling list and a light border", () => {
    expect(resultTabShellClass).toContain("flex");
    expect(resultTabShellClass).toContain("h-full");
    expect(resultTabShellClass).toContain("min-h-0");
    expect(resultTabListFrameClass).toContain("border-shell-border");
    expect(resultTabListFrameClass).not.toContain("shadow");
    expect(resultTabListClass).toContain("overflow-y-auto");
    expect(resultTabListClass).toContain("min-h-0");
    expect(resultTabListClass).toContain("flex-1");
  });

  it("sets the Resultaten heading to the 16/24 panel title with tabular counts", () => {
    expect(resultTabHeadingClass).toContain("text-lg");
    expect(resultTabHeadingClass).toContain("font-semibold");
    expect(resultTabHeadingClass).toContain("leading-6");
    expect(resultTabHeadingClass).toContain("tabular-nums");
  });

  it("rebuilds rows as 16 px token cards with 36 px icon buttons", () => {
    expect(resultTabRowClass).toContain("flight-plan-card");
    expect(resultTabRowClass).toContain("text-sm");
    expect(resultTabIconButtonClass).toContain("size-9");
    expect(resultTabIconButtonClass).toContain("focus-visible:outline");
    expect(resultTabEmptyClass).toContain("text-sm");
  });

  it("gives the details popup a 10 px bordered card that can scroll in a narrow panel", () => {
    expect(resultTabPopupClass).toContain("rounded-card");
    expect(resultTabPopupClass).toContain("border-shell-border");
    expect(resultTabPopupClass).toContain("shadow-jubilation");
    expect(resultTabPopupClass).toContain("max-h-[min(55vh,400px)]");
    expect(resultTabPopupClass).toContain("overflow-y-auto");
    expect(resultTabPopupClass).not.toContain("max-w-[250px]");
  });
});

describe("Resultaten source wiring", () => {
  it("turns star, details, and more into named buttons and keeps compact row actions", () => {
    const row = readSrc(
      "Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointRow.tsx"
    );

    expect(row).toContain('aria-label={isStarred ? "Selectie opheffen" : "Selecteren"}');
    expect(row).toContain('aria-label="Details bekijken"');
    expect(row).toContain('aria-label="Meer acties"');
    expect(row).toContain("PointsRowActionLinks");
    expect(row).toContain("<button");
    expect(row).not.toContain("hover:bg-neutral-100");
    expect(row).not.toContain("text-gray-800");
    expect(row).not.toContain("<span className=\"my-auto\">");
  });

  it("reuses the Zoekresultaten action menu and hides single-page pagination", () => {
    const header = readSrc(
      "Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsHeader.tsx"
    );
    const functions = readSrc(
      "Components/HomePage/Body/Left/Common/ResultTab/ListPointsFunctions/index.tsx"
    );
    const footer = readSrc(
      "Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsFooter.tsx"
    );
    const frame = readSrc(
      "Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsListFrame.tsx"
    );

    expect(header).toContain("resultTabHeadingClass");
    expect(functions).toContain("SearchedResultsActionsMenu");
    expect(functions).not.toContain("ResultActionsList");
    expect(footer).toContain("Vorige pagina");
    expect(footer).toContain("Volgende pagina");
    expect(footer).toContain("totalPages");
    expect(frame).toContain("resultTabEmpty");
    expect(frame).not.toContain("border rounded shadow");
  });

  it("shows Dutch point-detail labels instead of internal field keys", () => {
    expect(pointDetailFieldLabel("omschrijving")).toBe("Omschrijving");
    expect(pointDetailFieldLabel("latitude")).toBe("Breedtegraad");
    expect(pointDetailFieldLabel("longitude")).toBe("Lengtegraad");
    expect(pointDetailFieldLabel("activiteit_id")).toBe("Activiteit");
    expect(pointDetailFieldLabel("organisatie_id")).toBe("Organisatie");
    expect(pointDetailFieldLabel("xcoordinaat_rd")).toBe("X (RD)");
    expect(pointDetailFieldLabel("ycoordinaat_rd")).toBe("Y (RD)");
    expect(formatPointDetailValue("herhalen", 1)).toBe("Ja");
    expect(formatPointDetailValue("vertrouwelijk", 0)).toBe("Nee");

    const fields = readSrc(
      "Components/HomePage/Body/Left/Common/PointDetailsFieldsList.tsx"
    );
    expect(fields).toContain("pointDetailFieldLabel");
    expect(fields).not.toContain("{field}</dt>");
  });
});
