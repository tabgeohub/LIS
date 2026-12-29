import { describe, expect, it, vi } from "vitest";
import type { EnrichedPointType } from "Types";
import { runMultiPointDelete } from "./runMultiPointDelete";

const point = (id: number) =>
  ({ id, omschrijving: `Punt ${id}` }) as EnrichedPointType;

/** Same contract as useDeleteData: a refusal shows a toast and resolves. */
function deleteExcept(refusedIds: number[]) {
  return async ({ id, onSuccess }: { id: number; onSuccess?: () => void }) => {
    if (!refusedIds.includes(id)) onSuccess?.();
  };
}

async function run(refusedIds: number[]) {
  const setPoints = vi.fn();
  const logStep = vi.fn();
  await runMultiPointDelete({
    selectedPoints: [point(1), point(2)],
    deleteData: deleteExcept(refusedIds),
    points: [point(1), point(2), point(3)],
    setPoints,
    setSelectedPoints: vi.fn(),
    yellowGraphicsLayer: null,
    graphicsLayer: null,
    graphicsLayerHover: null,
    mapView: null,
    setShowConfirmModal: vi.fn(),
    logStep,
  });
  return { setPoints, logStep };
}

describe("runMultiPointDelete", () => {
  it("keeps a refused point in the list and removes the deleted one", async () => {
    const { setPoints, logStep } = await run([1]);
    expect(setPoints).toHaveBeenCalledWith([point(1), point(3)]);
    expect(logStep).toHaveBeenCalledWith(expect.any(String), {
      deletedPoints: ["Punt 2"],
      count: 1,
    });
  });

  it("leaves the list alone when every point is refused", async () => {
    const { setPoints } = await run([1, 2]);
    expect(setPoints).not.toHaveBeenCalled();
  });
});
