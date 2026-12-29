import { describe, expect, it } from "vitest";
import { applyDuplicatedPlanFields } from "./Step2/applyDuplicatedPlanFields";
import { buildDuplicateFlightPlanCreatePayload } from "./Step2/buildDuplicateFlightPlanCreatePayload";
import {
  duplicateFlightPlanBodyClass,
  duplicateFlightPlanCardClass,
  duplicateFlightPlanFieldClass,
  duplicateFlightPlanFieldGroups,
  duplicateFlightPlanFooterClass,
  duplicateFlightPlanHeadingClass,
  duplicateFlightPlanLabelClass,
  duplicateFlightPlanShellClass,
  duplicateFlightPlanStackedFieldClass,
  duplicateFlightPlanWarningClass,
} from "./duplicateFlightPlanChrome";
import type { FlightPlanType } from "Types";

describe("duplicate flight-plan panel chrome", () => {
  it("fills the side panel with one padded scrolling body and no nested 60vh area", () => {
    expect(duplicateFlightPlanShellClass).toContain("flex");
    expect(duplicateFlightPlanShellClass).toContain("h-full");
    expect(duplicateFlightPlanShellClass).toContain("min-h-0");
    expect(duplicateFlightPlanShellClass).toContain("flex-col");
    expect(duplicateFlightPlanShellClass).toContain("bg-shell-ribbon");
    expect(duplicateFlightPlanBodyClass).toContain("min-h-0");
    expect(duplicateFlightPlanBodyClass).toContain("flex-1");
    expect(duplicateFlightPlanBodyClass).toContain("overflow-y-auto");
    expect(duplicateFlightPlanBodyClass).toContain("bg-shell-ribbon");
    expect(duplicateFlightPlanBodyClass).toContain("p-3");
    expect(duplicateFlightPlanBodyClass).not.toContain("60vh");
    expect(duplicateFlightPlanBodyClass).not.toContain("overflow-y-scroll");
  });

  it("keeps actions in a wrapping white footer with Vorige able to sit on the left", () => {
    expect(duplicateFlightPlanFooterClass).toContain("flex");
    expect(duplicateFlightPlanFooterClass).toContain("shrink-0");
    expect(duplicateFlightPlanFooterClass).toContain("flex-wrap");
    expect(duplicateFlightPlanFooterClass).toContain("justify-end");
    expect(duplicateFlightPlanFooterClass).toContain("gap-2");
    expect(duplicateFlightPlanFooterClass).toContain("border-t");
    expect(duplicateFlightPlanFooterClass).toContain("border-shell-border");
    expect(duplicateFlightPlanFooterClass).toContain("bg-white");
    expect(duplicateFlightPlanFooterClass).toContain("p-3");
  });
});

describe("duplicate flight-plan field grouping", () => {
  it("groups the existing fields into the three named cards in the original order", () => {
    expect(duplicateFlightPlanFieldGroups.map((group) => group.title)).toEqual([
      "Vluchtplan",
      "Vluchtgegevens",
      "Aanvullende gegevens",
    ]);
    expect(duplicateFlightPlanFieldGroups[0].labels).toEqual([
      "Vluchtnummer",
      "Aanmaker",
      "Aanmaakdatum",
      "Omschrijving",
    ]);
    expect(duplicateFlightPlanFieldGroups[1].labels).toEqual([
      "Piloot",
      "Waarnemer",
      "Inspectiedatum",
      "Type luchtvaartuig",
      "Aantal passagiers",
    ]);
    expect(duplicateFlightPlanFieldGroups[2].labels).toEqual([
      "Doel en hoofdthema",
      "Aanvullende info",
      "Geplande vliegduur",
    ]);
  });

  it("uses white cards, stacked 16 px labels, and full-width 40 px controls", () => {
    expect(duplicateFlightPlanCardClass).toContain("rounded-card");
    expect(duplicateFlightPlanCardClass).toContain("border-shell-border");
    expect(duplicateFlightPlanCardClass).toContain("bg-white");
    expect(duplicateFlightPlanCardClass).toContain("p-3");
    expect(duplicateFlightPlanCardClass).toContain("space-y-3");
    expect(duplicateFlightPlanHeadingClass).toContain("text-sm");
    expect(duplicateFlightPlanHeadingClass).toContain("font-semibold");
    expect(duplicateFlightPlanHeadingClass).toContain("text-shell-text");
    expect(duplicateFlightPlanLabelClass).toContain("text-sm");
    expect(duplicateFlightPlanLabelClass).toContain("font-medium");
    expect(duplicateFlightPlanLabelClass).toContain("text-shell-label");
    expect(duplicateFlightPlanStackedFieldClass).toContain("flex");
    expect(duplicateFlightPlanStackedFieldClass).toContain("flex-col");
    expect(duplicateFlightPlanStackedFieldClass).toContain("min-w-0");
    expect(duplicateFlightPlanStackedFieldClass).toContain("w-full");
    expect(duplicateFlightPlanFieldClass).toContain("inputClass");
    expect(duplicateFlightPlanFieldClass).toContain("!min-h-10");
    expect(duplicateFlightPlanFieldClass).toContain("w-full");
    expect(duplicateFlightPlanWarningClass).toContain("text-sm");
    expect(duplicateFlightPlanWarningClass).not.toContain("text-xs");
  });
});

describe("duplicate flight-plan hydration and payload", () => {
  it("copies the source plan fields and leaves the new flight number for the user", () => {
    const assigned: Record<string, unknown> = {};
    const store = {
      setAanmaker: (v: string) => {
        assigned.aanmaker = v;
      },
      setAanmaaldatum: (v: string) => {
        assigned.aanmaaldatum = v;
      },
      setOmschrijving: (v: string) => {
        assigned.omschrijving = v;
      },
      setWaarnemer: (v: string) => {
        assigned.waarnemer = v;
      },
      setPiloot: (v: string) => {
        assigned.piloot = v;
      },
      setGeplandeVliegduur: (v: string | number) => {
        assigned.geplandeVliegduur = v;
      },
      setTypeLuchtvaartuig: (v: string) => {
        assigned.typeLuchtvaartuig = v;
      },
      setAantalPassagiers: (v: string | number) => {
        assigned.aantalPassagiers = v;
      },
      setDoelEnHoofdthema: (v: string) => {
        assigned.doelEnHoofdthema = v;
      },
      setAanvullendeInfo: (v: string) => {
        assigned.aanvullendeInfo = v;
      },
      setBasemap: (v: string) => {
        assigned.basemap = v;
      },
      setLayers: (v: unknown) => {
        assigned.layers = v;
      },
    };

    applyDuplicatedPlanFields(store, {
      user_id: 42,
      datum: "2026-12-09",
      omschrijving: "Kopieer mij",
      waarnemer: "Observator",
      piloot: "Piloot A",
      geplandeVliegduur: "1:30",
      typeLuchtvaartuig: "H135",
      passagiers: 2,
      hoofdthema: "Water",
      aanvullende: "Let op dijken",
      basemap: "topo",
      layers: "laag-a",
    } as FlightPlanType);

    expect(assigned).toEqual({
      aanmaker: "42",
      aanmaaldatum: "2026-12-09",
      omschrijving: "Kopieer mij",
      waarnemer: "Observator",
      piloot: "Piloot A",
      geplandeVliegduur: "1:30",
      typeLuchtvaartuig: "H135",
      aantalPassagiers: 2,
      doelEnHoofdthema: "Water",
      aanvullendeInfo: "Let op dijken",
      basemap: "topo",
      layers: "laag-a",
    });
    expect(assigned).not.toHaveProperty("vluchtnummer");
  });

  it("keeps copied text fields as strings when the source plan stores empty values", () => {
    const assigned: Record<string, unknown> = {};
    applyDuplicatedPlanFields(
      {
        setAanmaker: (v) => {
          assigned.aanmaker = v;
        },
        setAanmaaldatum: (v) => {
          assigned.aanmaaldatum = v;
        },
        setOmschrijving: (v) => {
          assigned.omschrijving = v;
        },
        setWaarnemer: (v) => {
          assigned.waarnemer = v;
        },
        setPiloot: (v) => {
          assigned.piloot = v;
        },
        setGeplandeVliegduur: (v) => {
          assigned.geplandeVliegduur = v;
        },
        setTypeLuchtvaartuig: (v) => {
          assigned.typeLuchtvaartuig = v;
        },
        setAantalPassagiers: (v) => {
          assigned.aantalPassagiers = v;
        },
        setDoelEnHoofdthema: (v) => {
          assigned.doelEnHoofdthema = v;
        },
        setAanvullendeInfo: (v) => {
          assigned.aanvullendeInfo = v;
        },
        setBasemap: (v) => {
          assigned.basemap = v;
        },
        setLayers: (v) => {
          assigned.layers = v;
        },
      },
      {
        user_id: 42,
        datum: "2026-12-09",
        omschrijving: null,
        waarnemer: null,
        piloot: null,
        geplandeVliegduur: null,
        typeLuchtvaartuig: null,
        passagiers: null,
        hoofdthema: null,
        aanvullende: null,
        basemap: null,
        layers: null,
      } as unknown as FlightPlanType
    );

    expect(assigned.omschrijving).toBe("");
    expect(assigned.waarnemer).toBe("");
    expect(assigned.piloot).toBe("");
    expect(assigned.geplandeVliegduur).toBe("");
    expect(assigned.typeLuchtvaartuig).toBe("");
    expect(assigned.doelEnHoofdthema).toBe("");
    expect(assigned.aanvullendeInfo).toBe("");
    expect(assigned.basemap).toBe("");
    expect(assigned.layers).toBe("");
  });

  it("builds the same create payload as the shared flight-plan assembler", () => {
    const store = {
      vluchtnummer: "KOPIE01",
      omschrijving: "Kopieer mij",
      waarnemer: "Observator",
      piloot: "Piloot A",
      datum: "2026-12-22",
      geplandeVliegduur: "1:30",
      typeLuchtvaartuig: "H135",
      aantalPassagiers: 2,
      doelEnHoofdthema: "Water",
      aanvullendeInfo: "Let op dijken",
    };
    const points = [11, 12, 13];
    const payload = buildDuplicateFlightPlanCreatePayload({
      store,
      points,
      basemap: "topo",
      layers: ["laag-a", "laag-b"],
      userId: 7,
      regioId: "admin",
    });

    expect(payload).toEqual({
      vluchtnummer: "KOPIE01",
      omschrijving: "Kopieer mij",
      waarnemer: "Observator",
      piloot: "Piloot A",
      datum: "2026-12-22",
      vliegduur: "1:30",
      luchtvaartuig: "H135",
      passagiers: 2,
      hoofdthema: "Water",
      aanvullende: "Let op dijken",
      points: [11, 12, 13],
      basemap: "topo",
      layers: "laag-a,laag-b",
      user_id: 7,
      regio_id: "admin",
      status: "pre-prepared",
    });
  });
});
