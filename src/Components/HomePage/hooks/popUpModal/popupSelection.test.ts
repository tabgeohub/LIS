import { describe, expect, it } from "vitest";
import { shouldOpenPointDetailsAfterPopup } from "./popupSelection";

describe("point popup tab after a points refresh", () => {
  it("opens point details for a fresh map click from the layer list", () => {
    expect(
      shouldOpenPointDetailsAfterPopup({
        selectedTab: "none",
        selectedBottomTab: "Kaartlagenlijst",
      })
    ).toBe(true);
  });

  it("keeps the add-to-plan panel open so the success card stays visible", () => {
    expect(
      shouldOpenPointDetailsAfterPopup({
        selectedTab: "none",
        selectedBottomTab: "addToPlan",
      })
    ).toBe(false);
  });
});
