import { describe, expect, it, vi } from "vitest";
import { resolveTokenRefresh } from "./resolveTokenRefresh";

describe("ArcGIS token refresh coordination", () => {
  it("checks the session once and retries one safe token request", async () => {
    const token = vi.fn().mockResolvedValueOnce({ kind: "unauthorized" }).mockResolvedValueOnce({ kind: "ready" });
    const session = vi.fn().mockResolvedValue({ status: 200 });
    expect(await resolveTokenRefresh(token, session, () => true)).toEqual({ kind: "ready" });
    expect(token).toHaveBeenCalledTimes(2);
    expect(session).toHaveBeenCalledOnce();
  });
  it("stops after a repeated 401 without treating a valid session as expired", async () => {
    const token = vi.fn().mockResolvedValue({ kind: "unauthorized" });
    expect(await resolveTokenRefresh(token, async () => ({ status: 200 }), () => true)).toEqual({ kind: "unavailable" });
    expect(token).toHaveBeenCalledTimes(2);
  });
  it("recognizes an expired session without a second token request", async () => {
    const token = vi.fn().mockResolvedValue({ kind: "unauthorized" });
    expect(await resolveTokenRefresh(token, async () => ({ status: 401 }), () => true)).toEqual({ kind: "unauthorized" });
    expect(token).toHaveBeenCalledOnce();
  });
  it("preserves a temporary session outage and cancels stale work", async () => {
    const token = vi.fn().mockResolvedValue({ kind: "unauthorized" });
    expect(await resolveTokenRefresh(token, async () => ({ status: 503, retryAfterSeconds: 12 }), () => true)).toEqual({ kind: "unavailable", retryAfterSeconds: 12 });
    expect(await resolveTokenRefresh(token, async () => ({ status: 200 }), () => false)).toEqual({ kind: "cancelled" });
  });
});
