import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Migrated flight detail chrome", () => {
  it("wraps the page in the dashboard shell with a return path", () => {
    const source = readSrc("Components/DashboardPage/MigratedFlightDetail.tsx");

    expect(source).toContain("dashboardPageClass");
    expect(source).toContain("Navbar");
    expect(source).toContain("Sidebar");
    expect(source).toContain('href="/dashboard"');
    expect(source).toContain("Dashboard");
  });

  it("uses a bordered white panel with a gray header and 24 px body padding", () => {
    const source = readSrc("Components/DashboardPage/MigratedFlightDetail.tsx");

    expect(source).toContain("rounded-panel");
    expect(source).toContain("dashboardPanelHeaderClass");
    expect(source).toMatch(/dashboardPanelBodyClass|p-6/);
    expect(source).toMatch(/border-border|border-shell-border/);
    expect(source).not.toContain("shadow-sm");
  });

  it("keeps the original flight fields and adds the remaining readable metadata", () => {
    const source = readSrc("Components/DashboardPage/MigratedFlightDetail.tsx");

    expect(source).toContain("Flight number");
    expect(source).toContain("Date");
    expect(source).toContain("Region");
    expect(source).toContain("Status");
    expect(source).toMatch(/omschrijving|Description/);
    expect(source).toMatch(/aanvullende|Additional data/);
    expect(source).toMatch(/hoofdthema|piloot|luchtvaartuig|Flight data/);
    expect(source).toMatch(/points_data|Points/);
    expect(source).toMatch(/geometries|Geometries/);
    expect(source).toContain("text-sm");
    expect(source).toContain("tabular-nums");
  });

  it("keeps loading, missing-flight, and unauthorized states distinct and English", () => {
    const source = readSrc("Components/DashboardPage/MigratedFlightDetail.tsx");

    expect(source).toContain("Sign in to view this flight.");
    expect(source).toMatch(/Loading flight|Loading/);
    expect(source).toContain("Flight unavailable or outside your region");
    expect(source).not.toContain("U bent niet geautoriseerd");
  });

  it("lets dashboard sidebar items return to /dashboard from the flight page", () => {
    const sidebar = readSrc("Components/DashboardPage/Sidebar.tsx");
    const migration = readSrc("Components/DashboardPage/FlightMigration.tsx");

    expect(sidebar).toContain("useNavigate");
    expect(sidebar).toContain('navigate("/dashboard")');
    expect(migration).toContain("/dashboard/flight/");
    expect(migration).toContain("View");
  });
});
