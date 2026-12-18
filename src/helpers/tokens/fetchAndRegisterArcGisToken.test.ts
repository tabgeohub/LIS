import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const identity = vi.hoisted(() => ({ registerToken: vi.fn(), destroyCredentials: vi.fn() }));
vi.mock("@arcgis/core/identity/IdentityManager", () => ({ default: identity }));
import { clearArcGisCredentials, fetchAndRegisterArcGisToken } from "./fetchAndRegisterArcGisToken";

describe("ArcGIS token acquisition", () => {
  const storage = { setItem: vi.fn(), removeItem: vi.fn() };
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubGlobal("localStorage", storage);
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    [401, "unauthorized"], [403, "forbidden"], [500, "unavailable"],
  ])("classifies HTTP %s without registering credentials", async (status, kind) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status })));
    expect(await fetchAndRegisterArcGisToken("/token", ["https://example.test"])).toEqual({ kind });
    expect(identity.registerToken).not.toHaveBeenCalled();
  });

  it("exposes a retry delay for a temporary outage", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 503, headers: { "Retry-After": "12" } })));
    expect(await fetchAndRegisterArcGisToken("/token", [])).toEqual({ kind: "unavailable", retryAfterSeconds: 12 });
  });

  it("registers a successful token once for each normalized server", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ access_token: "test-token" })));
    expect(await fetchAndRegisterArcGisToken("/token", ["https://example.test/", "https://example.test"])).toEqual({ kind: "ready" });
    expect(identity.registerToken).toHaveBeenCalledTimes(1);
    expect(storage.setItem).toHaveBeenCalledWith("credential_token", "test-token");
  });

  it("does not register a late response after logout or unmount", async () => {
    const controller = new AbortController();
    let resolveResponse!: (response: Response) => void;
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise<Response>((resolve) => { resolveResponse = resolve; })));
    const result = fetchAndRegisterArcGisToken("/token", ["https://example.test"], controller.signal);
    controller.abort();
    resolveResponse(Response.json({ access_token: "late-token" }));
    expect(await result).toEqual({ kind: "unavailable" });
    expect(identity.registerToken).not.toHaveBeenCalled();
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it("clears ArcGIS identity and stored credentials", () => {
    clearArcGisCredentials();
    expect(identity.destroyCredentials).toHaveBeenCalledOnce();
    expect(storage.removeItem).toHaveBeenCalledWith("credential_token");
    expect(storage.removeItem).toHaveBeenCalledWith("credential_server");
  });
});
