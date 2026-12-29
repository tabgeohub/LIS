import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Dashboard chrome", () => {
  it("keeps 12 px panels with a light border and no shadow", () => {
    const styles = readSrc("Components/DashboardPage/dashboardStyles.ts");

    expect(styles).toContain("rounded-panel border border-border bg-white");
    expect(styles).not.toContain("shadow-sm");
  });

  it("gives form panels a gray header and 24 px body padding", () => {
    const addUser = readSrc("Components/DashboardPage/AddUser/index.tsx");
    const editUser = readSrc("Components/DashboardPage/EditUser/EditUserForm.tsx");
    const reset = readSrc(
      "Components/DashboardPage/ResetPassword/ResetPasswordForm.tsx"
    );
    const empty = readSrc(
      "Components/DashboardPage/shared/NoUserSelectedPanel.tsx"
    );
    const flights = readSrc("Components/DashboardPage/FlightMigration.tsx");

    for (const source of [addUser, editUser, reset, empty, flights]) {
      expect(source).toContain("dashboardPanelHeaderClass");
      expect(source).toContain("dashboardPanelBodyClass");
    }
  });

  it("uses dashboard table chrome, wrapping cells, and day/month/year dates", () => {
    const flights = readSrc("Components/DashboardPage/FlightMigration.tsx");
    const table = readSrc("Components/DashboardPage/AllUsersTable/Table.tsx");
    const styles = readSrc("Components/DashboardPage/dashboardStyles.ts");

    expect(flights).toContain("dashboardTableHeadClass");
    expect(flights).toContain("dashboardTableCellClass");
    expect(flights).toContain("tabular-nums");
    expect(flights).toContain('toLocaleDateString("en-GB")');
    expect(flights).not.toContain("toLocaleDateString()");
    expect(flights).toContain("bg-[#FFFBEB]");
    expect(flights).toContain("border-[#FDE68A]");
    expect(flights).toContain("text-[#78350F]");
    expect(table).toContain("text-sm font-semibold");
    expect(table).not.toContain("text-xs font-semibold");
    expect(styles).toContain("break-words");
    expect(styles).not.toContain("whitespace-nowrap px-6 py-4");
  });

  it("uses English unauthorized and delete-dialog close naming", () => {
    const page = readSrc("Components/DashboardPage/index.tsx");
    const modal = readSrc(
      "Components/DashboardPage/AllUsersTable/DeleteConfirmModal.tsx"
    );
    const chrome = readSrc("Components/Common/ConfirmModalChrome.tsx");

    expect(page).toContain("You are not authorized to view this page.");
    expect(page).not.toContain("U bent niet geautoriseerd");
    expect(modal).toContain('closeLabel="Close"');
    expect(modal).not.toContain("max-w-lg");
    expect(chrome).toContain("closeLabel");
    expect(chrome).toContain('closeLabel = "Sluiten"');
  });
});
