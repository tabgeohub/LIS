/**
 * Owners keep their original layer references. Follow this chain when a layer
 * is replaced so toggles and cleanup act on the instance currently in the map.
 */
const replacements = new WeakMap<__esri.Layer, __esri.Layer>();
const recoverable = new WeakSet<__esri.Layer>();
const factories = new WeakMap<__esri.Layer, () => __esri.Layer>();
type SerializableLayer = __esri.Layer & {
  clone?: () => __esri.Layer;
  toJSON?: () => unknown;
  read?: (json: unknown) => unknown;
  constructor: new () => __esri.Layer;
};

export function resolveOperationalLayer<T extends __esri.Layer>(layer: T): T {
  let current: __esri.Layer = layer;
  while (replacements.has(current)) current = replacements.get(current)!;
  return current as T;
}

export function registerOperationalLayer(layer: __esri.Layer, factory?: () => __esri.Layer): void {
  const current = resolveOperationalLayer(layer);
  recoverable.add(current);
  if (factory) factories.set(current, factory);
}

export function isRecoverableOperationalLayer(layer: __esri.Layer): boolean {
  const candidate = layer as SerializableLayer;
  return recoverable.has(layer) && (factories.has(layer) || typeof candidate.clone === "function" ||
    (typeof candidate.toJSON === "function" && typeof candidate.read === "function" && typeof candidate.constructor === "function"));
}

export function createOperationalLayerReplacement(layer: __esri.Layer): __esri.Layer {
  const factory = factories.get(layer);
  if (factory) return factory();
  const source = layer as SerializableLayer;
  if (source.clone) return source.clone();
  const json = source.toJSON!();
  const fresh = new source.constructor() as SerializableLayer;
  try {
    fresh.read!(json);
    if (source.type === "map-image") {
      const original = source as unknown as __esri.MapImageLayer;
      const replacement = fresh as unknown as __esri.MapImageLayer;
      if (original.sublayers) replacement.sublayers = original.sublayers.map((sublayer) => sublayer.clone());
    }
    return fresh;
  } catch (error) {
    fresh.destroy();
    throw error;
  }
}

export type OperationalRecoveryResult = {
  recovered: number;
  failed: string[];
  skipped: string[];
};

type LayerContainer = { layers: __esri.Collection<__esri.Layer> };

function getContainer(layer: __esri.Layer): LayerContainer | null {
  const parent = layer.parent;
  if (!parent || !("layers" in parent)) return null;
  return parent as LayerContainer;
}

/**
 * Load a fresh instance before swapping it into the same collection and index.
 * A removed or hidden layer is never resurrected by a late response.
 */
export async function recoverOperationalLayers(input: {
  map: __esri.Map;
  layers: __esri.Layer[];
  isCurrent: () => boolean;
}): Promise<OperationalRecoveryResult> {
  const result: OperationalRecoveryResult = { recovered: 0, failed: [], skipped: [] };
  await Promise.all(input.layers.map(async (original) => {
    const name = original.title || "Naamloze kaartlaag";
    const parent = getContainer(original);
    if (!isRecoverableOperationalLayer(original) || !parent || !input.map.allLayers.includes(original)) {
      result.skipped.push(name);
      return;
    }
    let replacement: __esri.Layer | undefined;
    try {
      replacement = createOperationalLayerReplacement(original);
      replacement.id = original.id;
      await replacement.load();
      const index = parent.layers.indexOf(original);
      if (!input.isCurrent() || index < 0 || original.parent !== parent ||
          !input.map.allLayers.includes(original) || !original.visible) {
        replacement.destroy();
        result.skipped.push(name);
        return;
      }
      replacement.visible = original.visible;
      replacement.opacity = original.opacity;
      replacement.title = original.title;
      parent.layers.remove(original);
      try {
        parent.layers.add(replacement, index);
      } catch (error) {
        parent.layers.add(original, Math.min(index, parent.layers.length));
        throw error;
      }
      replacements.set(original, replacement);
      recoverable.add(replacement);
      const factory = factories.get(original);
      if (factory) factories.set(replacement, factory);
      result.recovered++;
    } catch {
      replacement?.destroy();
      result.failed.push(name);
    }
  }));
  return result;
}
