import { describe, expect, it } from "vitest";
import { resolveMapHealth } from "./mapHealthState";

const ready = { fatal: false, showBasemap: true, basemapStatus: "loaded", baseStatuses: ["loaded", "loaded"], baseViewFailed: false, otherFailed: false, ready: true, timedOut: false, suspended: false, width: 1440, height: 747 };

describe("map health", () => {
  it("detects a failed vector base layer when hillshade and the view are ready", () => {
    expect(resolveMapHealth({ ...ready, baseStatuses: ["loaded", "failed"] })).toBe("basemapFailed");
  });
  it("treats an intentionally hidden basemap as healthy", () => {
    expect(resolveMapHealth({ ...ready, showBasemap: false, baseStatuses: ["failed"] })).toBe("ready");
  });
  it("does not diagnose a timed-out zero-height suspended view as a basemap failure", () => {
    expect(resolveMapHealth({ ...ready, ready: false, height: 0, suspended: true, timedOut: true })).toBe("loading");
  });
  it("distinguishes overlay and rendering errors from a healthy base", () => {
    expect(resolveMapHealth({ ...ready, otherFailed: true })).toBe("layersFailed");
    expect(resolveMapHealth({ ...ready, fatal: true })).toBe("viewFailed");
  });
});
