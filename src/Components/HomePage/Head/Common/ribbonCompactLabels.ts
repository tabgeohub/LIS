import content from "../../../../constants/content.json";

const COMPACT_LABELS: Record<string, string> = {
  ...content.voorbereiding.compactTabs,
  aandachtspuntenFilteren: content.layout.filterSection.compactFilterBtn,
};

export function compactRibbonLabel(id: string): string | undefined {
  return COMPACT_LABELS[id];
}
