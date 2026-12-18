import { afterEach, describe, expect, it, vi } from "vitest";
import axios from "axios";
import { useAuth } from "hooks/zustand/ui/useAuth";
import { usePointsStore } from "./usePointsStore";
import { useGeometriesStore } from "./useGeometriesStore";

describe("feature requests across sessions", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    useAuth.getState().setUser({ user_id: 0, user_name: "", role: "" });
    usePointsStore.setState({ points: [], dbPoints: [] });
    useGeometriesStore.setState({ geometries: [], dbGeometries: [] });
  });

  it.each(["points", "geometries"])("ignores a late %s response after a session changes", async (kind) => {
    useAuth.getState().setUser({ user_id: 1, user_name: "first", role: "admin" });
    let complete!: (value: { data: unknown[] }) => void;
    vi.spyOn(axios, "get").mockReturnValue(new Promise((resolve) => { complete = resolve; }));
    const pending = kind === "points" ? usePointsStore.getState().fetchPoints() : useGeometriesStore.getState().fetchGeometries();
    useAuth.getState().setUser({ user_id: 0, user_name: "", role: "" });
    useAuth.getState().setUser({ user_id: 1, user_name: "first", role: "admin" });
    complete({ data: [{ id: 1 }] });
    await pending;
    expect(kind === "points" ? usePointsStore.getState().points : useGeometriesStore.getState().geometries).toEqual([]);
  });
});
