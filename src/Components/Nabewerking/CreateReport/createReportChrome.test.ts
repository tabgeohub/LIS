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

describe("Waarnemingsrapport chrome", () => {
  it("raises error text to 16 px on danger tokens with an alert role", () => {
    const banner = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step3/components/ErrorBanner.tsx"
    );
    const loading = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step3/components/LoadingPhase.tsx"
    );

    expect(banner).toContain("text-sm");
    expect(banner).toContain('role="alert"');
    expect(banner).toContain("border-shell-danger-border");
    expect(banner).toContain("text-shell-danger");
    expect(banner).not.toContain("rounded-md");
    expect(banner).not.toContain("border-red-300");
    expect(banner).not.toContain("bg-red-50");
    expect(banner).not.toContain("text-red-800");
    expect(loading).toContain("text-shell-danger");
    expect(loading).not.toContain("text-red-600");
  });

  it("uses 10 px loading and success cards", () => {
    const loading = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step3/components/LoadingPhase.tsx"
    );
    const success = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step3/components/SuccessPhase.tsx"
    );

    expect(loading).toContain("rounded-card");
    expect(loading).not.toContain("rounded-lg");
    expect(success).toContain("rounded-card");
    expect(success).not.toContain("rounded-lg");
  });

  it("keeps flight selection on 16 px summary cards with 10 px radius", () => {
    const css = readSrc("index.css");
    const summary = readSrc("Components/Common/flightPlanSummaryChrome.ts");
    const card = cssBlock(css, ".flight-plan-card");
    const selected = cssBlock(css, '.flight-plan-card[data-selected="true"]');
    const step1 = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step1/SinglePlan.tsx"
    );

    expect(card).toContain("rounded-card");
    expect(selected).toContain("bg-shell-selected");
    expect(summary).toContain("text-sm");
    expect(step1).toContain("FlightPlanSummary");
    expect(step1).toContain("FlightPlanClickableRow");
  });

  it("keeps loading and status near the action and retry on the observation step", () => {
    const step3 = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step3/index.tsx"
    );
    const loading = readSrc(
      "Components/Nabewerking/CreateReport/Steps/Step3/components/LoadingPhase.tsx"
    );

    expect(step3).toContain("ErrorBanner");
    expect(step3).toContain("LoadingPhase");
    expect(loading).toContain("setStep(2)");
    expect(loading).not.toContain("clear(");
    expect(loading).not.toContain("setSelectedPoints");
  });
});
