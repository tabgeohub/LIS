import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatFlightPlanDate } from "./flightPlanDate";

const srcRoot = path.resolve(__dirname, "../../../../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Zoekresultaten chrome", () => {
  it("uses token surfaces and distinct plan and point icons", () => {
    const overview = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/SearchedResults.tsx"
    );

    expect(overview).toContain("bg-shell-ribbon");
    expect(overview).toContain("bg-primary-muted");
    expect(overview).toContain("TbRoute");
    expect(overview).toContain("TbMapPin");
    expect(overview).not.toContain("bg-slate-50");
    expect(overview).not.toContain("bg-blue-50");
    expect(overview).not.toContain("FaMapMarkedAlt");
    expect(overview).toContain("text-sm");
  });

  it("gives points, plan-list, and plan-details header buttons a focus ring", () => {
    const pointsHeader = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/Header.tsx"
    );
    const plansHeader = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/Header.tsx"
    );
    const detailsHeader = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlanDetails/Header.tsx"
    );

    for (const header of [pointsHeader, plansHeader, detailsHeader]) {
      expect(header).toContain("focus-visible:outline-primary");
      expect(header).not.toContain("hover:bg-primary-muted\"");
    }
  });

  it("formats flight-plan dates in Dutch and uses caption tokens on details", () => {
    expect(formatFlightPlanDate("2026-12-10")).toBe("10 dec 2026");

    const details = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlanDetails/Details.tsx"
    );

    expect(details).toContain("formatFlightPlanDate");
    expect(details).toContain("text-shell-caption");
    expect(details).toContain("bg-shell-ribbon");
    expect(details).not.toContain("formatDate");
    expect(details).not.toContain("text-gray-500");
    expect(details).not.toContain("text-md");
    expect(details).not.toContain("bg-slate-50");
    expect(details).not.toContain("flightPlan?.datum ? flightPlan?.datum");
  });

  it("routes the selected-plan row menu through the Zoekresultaten menu caps", () => {
    const list = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/List.tsx"
    );
    const clicked = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/ClickedPlan.tsx"
    );

    expect(clicked).toContain("SearchedResultsActionsMenu");
    expect(clicked).not.toContain("ResultActionsList");
    expect(list).toContain("RowActionsMenu");
    expect(list).not.toContain("rounded-lg shadow-lg");
    expect(list).not.toContain("max-h-[min(60vh,400px)]");
  });

  it("places both result-list row menus inside the panel", () => {
    const points = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/index.tsx"
    );
    const plans = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/List.tsx"
    );

    for (const list of [points, plans]) {
      expect(list).toContain("<RowActionsMenu");
      expect(list).not.toContain("window.innerWidth");
      expect(list).not.toContain("100vw");
    }
  });

  it("uses primary and muted star colors on 36 px labelled buttons", () => {
    const points = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/PointsListRow.tsx"
    );
    const plans = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/List.tsx"
    );

    for (const row of [points, plans]) {
      expect(row).toContain("text-primary");
      expect(row).toContain("text-shell-caption");
      expect(row).toContain("size-9");
      expect(row).not.toContain("text-blue-500");
      expect(row).not.toContain("text-gray-400");
    }
  });

  it("names pagination buttons in Dutch with type and focus rings", () => {
    const navigation = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/Navigation.tsx"
    );

    expect(navigation).toContain('type="button"');
    expect(navigation).toContain("Vorige pagina");
    expect(navigation).toContain("Volgende pagina");
    expect(navigation).toContain("focus-visible:outline-primary");
    expect(navigation).not.toContain("text-gray-400");
  });

  it("keeps the heading visible and shows LoadingBars while results load", () => {
    const tab = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/index.tsx"
    );

    expect(tab).toContain("LoadingBars");
    expect(tab).toContain("ZoekResultaten");
    expect(tab).not.toContain("return null");
  });

  it("replaces the English export alert with a Dutch toast", () => {
    const overviewMenu = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/ListPointsFunctions/index.tsx"
    );
    const shapefile = readSrc(
      "Components/HomePage/helpers/tableExports/shapefileExportCore.ts"
    );

    expect(overviewMenu).toContain("toast");
    expect(overviewMenu).toContain("Geen aandachtspunten om te exporteren.");
    expect(overviewMenu).not.toContain("No points to export.");
    expect(shapefile).not.toContain("No points to export.");
    expect(shapefile).toContain("Geen aandachtspunten om te exporteren.");
  });

  it("uses a 10 px add-to-plan card and danger error text", () => {
    const step1 = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step1/index.tsx"
    );
    const buttons = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step2/Buttons.tsx"
    );

    expect(step1).toContain("rounded-card");
    expect(step1).not.toContain("rounded-lg");
    expect(step1).toContain("Toevoegen");
    expect(buttons).toContain("text-danger");
    expect(buttons).not.toContain("text-red-700");
    expect(buttons).toContain("labels.toevoegen");
  });

  it("keeps one vertical scroll region around Zoekresultaten", () => {
    const left = readSrc("Components/HomePage/Body/Left/index.tsx");
    const overview = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/SearchedResults.tsx"
    );
    const points = readSrc(
      "Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/index.tsx"
    );

    expect(left).toContain('selectedBottomTab === "searched"');
    expect(left).toMatch(
      /selectedBottomTab === "searched"[\s\S]*overflow-hidden/
    );
    expect(left).not.toMatch(
      /selectedBottomTab === "searched"[\s\S]*overflow-y-auto thin-scrollbar/
    );
    expect(overview).toContain("overflow-y-auto");
    expect(points).toContain("overflow-y-auto");
  });
});
