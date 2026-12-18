import { beforeEach, describe, expect, it } from "vitest";
import {
  currentPanelHelp,
  normalizePanelHelp,
  usePanelHelpState,
} from "./panelHelpState";

describe("panel help stack", () => {
  beforeEach(() => {
    usePanelHelpState.setState({ entries: [] });
  });

  it("keeps the latest step text and restores the previous step", () => {
    const listId = usePanelHelpState.getState().push(["List help"]);
    const stepId = usePanelHelpState.getState().push(["Step help"]);

    expect(currentPanelHelp(usePanelHelpState.getState().entries)).toEqual([
      "Step help",
    ]);

    usePanelHelpState.getState().remove(stepId);
    expect(currentPanelHelp(usePanelHelpState.getState().entries)).toEqual([
      "List help",
    ]);

    usePanelHelpState.getState().update(listId, ["Updated list help"]);
    expect(currentPanelHelp(usePanelHelpState.getState().entries)).toEqual([
      "Updated list help",
    ]);
  });

  it("drops blank sentences", () => {
    expect(normalizePanelHelp(["  Keep this.  ", "", "   "])).toEqual([
      "Keep this.",
    ]);
  });
});
