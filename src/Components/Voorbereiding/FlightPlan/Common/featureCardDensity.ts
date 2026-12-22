export type FeatureCardDensity = "full" | "name";

export function isNameOnlyDensity(density?: FeatureCardDensity): boolean {
  return density === "name";
}
