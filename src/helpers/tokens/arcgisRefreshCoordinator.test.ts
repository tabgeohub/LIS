import { describe, expect, it, vi } from "vitest";
import { installArcgisRefresh, requestArcgisRefresh } from "./arcgisRefreshCoordinator";

describe("ArcGIS refresh coordinator", () => {
  it("uses the current session and ignores stale cleanup", async () => {
    const oldRefresh = vi.fn().mockResolvedValue(undefined);
    const newRefresh = vi.fn().mockResolvedValue(undefined);
    const removeOld = installArcgisRefresh(oldRefresh);
    const removeNew = installArcgisRefresh(newRefresh);
    removeOld();
    await requestArcgisRefresh();
    expect(oldRefresh).not.toHaveBeenCalled();
    expect(newRefresh).toHaveBeenCalledOnce();
    removeNew();
    await expect(requestArcgisRefresh()).rejects.toThrow("session is not ready");
  });
});
