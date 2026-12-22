import { describe, expect, it, vi } from "vitest";
import { submitAddToPlanSelection } from "./submitAddToPlanSelection";
import type { FlightPlanType } from "Types";

const plan = {
  id: 12,
  vluchtnummer: "VP-12",
  omschrijving: "Havenronde",
  points: [{ id: 3 }, { id: 4 }],
} as FlightPlanType;

describe("submit add-to-plan selection", () => {
  it("keeps the current point IDs and waits for a successful update before showing success", () => {
    const setSubStep = vi.fn();
    const afterSubmit = vi.fn();
    const onSuccess = vi.fn();
    const update = vi.fn();

    submitAddToPlanSelection({
      selectedPlan: plan,
      addedPointIds: [4, 8, null],
      setSubStep,
      update,
      afterSubmit,
      onSuccess,
    });

    expect(update).toHaveBeenCalledTimes(1);
    expect(update.mock.calls[0][0].data).toEqual({
      id: 12,
      points: [3, 4, 8],
    });
    expect(setSubStep).not.toHaveBeenCalled();
    expect(afterSubmit).not.toHaveBeenCalled();

    update.mock.calls[0][0].onSuccess();

    expect(setSubStep).toHaveBeenCalledWith(2);
    expect(afterSubmit).toHaveBeenCalledTimes(1);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("does nothing when no destination plan is selected", () => {
    const update = vi.fn();
    submitAddToPlanSelection({
      selectedPlan: null,
      addedPointIds: [8],
      setSubStep: vi.fn(),
      update,
    });
    expect(update).not.toHaveBeenCalled();
  });

  it("does not submit an empty or invalid point selection", () => {
    const update = vi.fn();
    const setSubStep = vi.fn();
    submitAddToPlanSelection({
      selectedPlan: plan,
      addedPointIds: [null, undefined, NaN],
      setSubStep,
      update,
    });
    expect(update).not.toHaveBeenCalled();
    expect(setSubStep).not.toHaveBeenCalled();
  });
});
