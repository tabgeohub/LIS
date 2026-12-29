import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

function cssBlock(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  expect(start).toBeGreaterThan(-1);
  const end = css.indexOf("}", start);
  return css.slice(start, end);
}

describe("Vluchtplanstatus chrome", () => {
  it("restyles the confirmation warning onto warning-card tokens at 16 px", () => {
    const modal = readSrc(
      "Components/Nabewerking/ChangeFlightPlanStatus/ConfirmModal.tsx"
    );

    expect(modal).toContain("bg-[#FFFBEB]");
    expect(modal).toContain("border-[#FDE68A]");
    expect(modal).toContain("text-[#78350F]");
    expect(modal).toContain("text-sm");
    expect(modal).toContain("afgesloten zonder inspectie");
    expect(modal).toContain("selectedPlan");
    expect(modal).not.toContain("rounded-lg");
    expect(modal).not.toContain("border-amber-300");
    expect(modal).not.toContain("bg-amber-50");
    expect(modal).not.toContain("text-amber-950");
  });

  it("keeps selection cards on 10 px radius and token selected fill", () => {
    const css = readSrc("index.css");
    const card = cssBlock(css, ".flight-plan-card");
    const selected = cssBlock(css, '.flight-plan-card[data-selected="true"]');
    const row = readSrc(
      "Components/Nabewerking/ChangeFlightPlanStatus/FlightPlan.tsx"
    );

    expect(card).toContain("rounded-card");
    expect(selected).toContain("bg-shell-selected");
    expect(selected).toContain("border-primary");
    expect(row).toContain("FlightPlanClickableRow");
  });

  it("keeps the existing confirmation as the final action with shared dialog chrome", () => {
    const modal = readSrc(
      "Components/Nabewerking/ChangeFlightPlanStatus/ConfirmModal.tsx"
    );
    const buttons = readSrc(
      "Components/Nabewerking/ChangeFlightPlanStatus/Buttons.tsx"
    );

    expect(modal).toContain("ConfirmModalChrome");
    expect(modal).toContain("modal.buttons.confirm");
    expect(buttons).toContain("disabled: !selectedPlan");
  });
});
