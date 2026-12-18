import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  LIS_ACTION_ICONS,
  LIS_MAP_CONTROL_ICONS,
  LIS_PAGE_ICONS,
  isDestructiveRibbonTool,
  isPersistentRibbonTool,
  lisIconPublicUrl,
} from "./lisIconRegistry";

const iconRoot = path.resolve(process.cwd(), "public/tabs-icons");

describe("lis icon registry", () => {
  it("maps every ribbon action id to an existing svg", () => {
    for (const [id, relativePath] of Object.entries(LIS_ACTION_ICONS)) {
      const filePath = path.join(iconRoot, relativePath);
      expect(fs.existsSync(filePath), id).toBe(true);
      expect(lisIconPublicUrl(relativePath)).toBe(`/tabs-icons/${relativePath}`);
    }
  });

  it("maps the five navigation tabs in registry order", () => {
    expect(Object.keys(LIS_PAGE_ICONS)).toEqual([
      "creatie",
      "voorbereiding",
      "nabewerking",
      "tools",
      "timeslider",
    ]);
    for (const relativePath of Object.values(LIS_PAGE_ICONS)) {
      expect(fs.existsSync(path.join(iconRoot, relativePath))).toBe(true);
    }
  });

  it("keeps optional map control assets on disk", () => {
    for (const relativePath of Object.values(LIS_MAP_CONTROL_ICONS)) {
      expect(fs.existsSync(path.join(iconRoot, relativePath))).toBe(true);
    }
  });

  it("treats reset, extent, and export as one-shot actions", () => {
    expect(isPersistentRibbonTool("herstelFilter")).toBe(false);
    expect(isPersistentRibbonTool("startgebied")).toBe(false);
    expect(isPersistentRibbonTool("exporteer")).toBe(false);
    expect(isPersistentRibbonTool("vluchtZoeken")).toBe(true);
    expect(isPersistentRibbonTool("aandachtspuntenFilteren")).toBe(true);
  });

  it("marks delete tools without treating them as selected actions", () => {
    expect(isDestructiveRibbonTool("removeFlightPlan")).toBe(true);
    expect(isDestructiveRibbonTool("verwijderen")).toBe(true);
    expect(isDestructiveRibbonTool("vluchtZoeken")).toBe(false);
    expect(isPersistentRibbonTool("removeFlightPlan")).toBe(true);
  });
});
