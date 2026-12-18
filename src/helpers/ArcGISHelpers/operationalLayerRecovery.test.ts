import { describe, expect, it, vi } from "vitest";
import {
  isRecoverableOperationalLayer,
  recoverOperationalLayers,
  registerOperationalLayer,
  resolveOperationalLayer,
} from "./operationalLayerRecovery";

type TestLayer = {
  id: string;
  title: string;
  visible: boolean;
  opacity: number;
  parent: TestParent | null;
  load: ReturnType<typeof vi.fn>;
  clone: ReturnType<typeof vi.fn>;
  destroy: ReturnType<typeof vi.fn>;
};
type TestParent = { layers: {
  items: TestLayer[];
  indexOf: (layer: TestLayer) => number;
  remove: (layer: TestLayer) => void;
  add: (layer: TestLayer, index: number) => void;
  length: number;
} };

function layer(title: string): TestLayer {
  const result: TestLayer = {
    id: title, title, visible: true, opacity: 0.6, parent: null,
    load: vi.fn().mockResolvedValue(undefined),
    clone: vi.fn(),
    destroy: vi.fn(),
  };
  result.clone.mockImplementation(() => layer(title));
  return result;
}

function fixture(items: TestLayer[]) {
  const parent: TestParent = {
    layers: {
      items,
      indexOf: (item) => parent.layers.items.indexOf(item),
      remove: (item) => {
        const index = parent.layers.items.indexOf(item);
        if (index >= 0) parent.layers.items.splice(index, 1);
        item.parent = null;
      },
      add: (item, index) => {
        parent.layers.items.splice(index, 0, item);
        item.parent = parent;
      },
      get length() { return parent.layers.items.length; },
    },
  };
  items.forEach((item) => { item.parent = parent; });
  const map = { allLayers: { includes: (item: TestLayer) => parent.layers.items.includes(item) } };
  return { parent, map: map as unknown as __esri.Map };
}

function asLayer(value: TestLayer): __esri.Layer {
  return value as unknown as __esri.Layer;
}

describe("operational layer recovery", () => {
  it("replaces a registered failed layer in its original position and keeps the owner's reference usable", async () => {
    const first = layer("first");
    const original = layer("target");
    const last = layer("last");
    const replacement = layer("clone");
    original.clone.mockReturnValue(replacement);
    const { parent, map } = fixture([first, original, last]);
    registerOperationalLayer(asLayer(original));
    const result = await recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => true });
    expect(result).toEqual({ recovered: 1, failed: [], skipped: [] });
    expect(parent.layers.items).toEqual([first, replacement, last]);
    expect(replacement).toMatchObject({ id: "target", title: "target", visible: true, opacity: 0.6 });
    expect(resolveOperationalLayer(asLayer(original))).toBe(asLayer(replacement));
    expect(isRecoverableOperationalLayer(asLayer(replacement))).toBe(true);
  });

  it("keeps the old layer and its owner if the replacement fails to load", async () => {
    const original = layer("failed");
    const replacement = layer("replacement");
    replacement.load.mockRejectedValue(new Error("offline"));
    original.clone.mockReturnValue(replacement);
    const { parent, map } = fixture([original]);
    registerOperationalLayer(asLayer(original));
    expect(await recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => true }))
      .toEqual({ recovered: 0, failed: ["failed"], skipped: [] });
    expect(parent.layers.items).toEqual([original]);
    expect(resolveOperationalLayer(asLayer(original))).toBe(asLayer(original));
    expect(replacement.destroy).toHaveBeenCalledOnce();
  });

  it.each(["removed", "hidden", "session changed"])("does not restore a layer after it was %s during loading", async (change) => {
    const original = layer("target");
    const replacement = layer("replacement");
    let finish!: () => void;
    replacement.load.mockReturnValue(new Promise<void>((resolve) => { finish = resolve; }));
    original.clone.mockReturnValue(replacement);
    const { parent, map } = fixture([original]);
    registerOperationalLayer(asLayer(original));
    let current = true;
    const pending = recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => current });
    if (change === "removed") parent.layers.remove(original);
    if (change === "hidden") original.visible = false;
    if (change === "session changed") current = false;
    finish();
    expect(await pending).toEqual({ recovered: 0, failed: [], skipped: ["target"] });
    expect(parent.layers.items).not.toContain(replacement);
    expect(resolveOperationalLayer(asLayer(original))).toBe(asLayer(original));
    expect(replacement.destroy).toHaveBeenCalledOnce();
  });

  it("leaves unregistered layers in place", async () => {
    const original = layer("unmanaged");
    const { parent, map } = fixture([original]);
    expect(await recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => true }))
      .toEqual({ recovered: 0, failed: [], skipped: ["unmanaged"] });
    expect(original.clone).not.toHaveBeenCalled();
    expect(parent.layers.items).toEqual([original]);
  });

  it("follows repeated replacements from the original reference", async () => {
    const original = layer("first");
    const one = layer("one");
    const two = layer("two");
    original.clone.mockReturnValue(one);
    one.clone.mockReturnValue(two);
    const { parent, map } = fixture([original]);
    registerOperationalLayer(asLayer(original));
    await recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => true });
    await recoverOperationalLayers({ map, layers: [asLayer(one)], isCurrent: () => true });
    expect(resolveOperationalLayer(asLayer(original))).toBe(asLayer(two));
    expect(parent.layers.items).toEqual([two]);
  });

  it("uses an owner's factory for client-side layers and retains it for later retries", async () => {
    const original = layer("path");
    const one = layer("path");
    const two = layer("path");
    const factory = vi.fn().mockReturnValueOnce(one).mockReturnValueOnce(two);
    const { parent, map } = fixture([original]);
    registerOperationalLayer(asLayer(original), factory as unknown as () => __esri.Layer);
    await recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => true });
    await recoverOperationalLayers({ map, layers: [asLayer(one)], isCurrent: () => true });
    expect(factory).toHaveBeenCalledTimes(2);
    expect(original.clone).not.toHaveBeenCalled();
    expect(resolveOperationalLayer(asLayer(original))).toBe(asLayer(two));
    expect(parent.layers.items).toEqual([two]);
  });

  it("reconstructs a registered layer with ArcGIS JSON support when clone is unavailable", async () => {
    class SerializableLayer {
      id = "serialized";
      title = "serialized";
      visible = true;
      opacity = 0.5;
      parent: TestParent | null = null;
      url = "https://example.test/layer";
      load = vi.fn().mockResolvedValue(undefined);
      destroy = vi.fn();
      toJSON() { return { url: this.url, title: this.title }; }
      read(json: { url: string; title: string }) { this.url = json.url; this.title = json.title; }
    }
    const original = new SerializableLayer();
    const { parent, map } = fixture([original as unknown as TestLayer]);
    const originalLayer = original as unknown as __esri.Layer;
    registerOperationalLayer(originalLayer);
    const result = await recoverOperationalLayers({ map, layers: [originalLayer], isCurrent: () => true });
    const replacement = parent.layers.items[0] as unknown as SerializableLayer;
    expect(result.recovered).toBe(1);
    expect(replacement).toBeInstanceOf(SerializableLayer);
    expect(replacement).not.toBe(original);
    expect(replacement.url).toBe(original.url);
    expect(replacement.opacity).toBe(0.5);
    expect(resolveOperationalLayer(originalLayer)).toBe(replacement);
  });

  it("recovers available layers while retaining layers that still fail", async () => {
    const good = layer("available");
    const bad = layer("offline");
    const recovered = layer("replacement");
    const rejected = layer("rejected");
    rejected.load.mockRejectedValue(new Error("offline"));
    good.clone.mockReturnValue(recovered);
    bad.clone.mockReturnValue(rejected);
    const { parent, map } = fixture([good, bad]);
    registerOperationalLayer(asLayer(good));
    registerOperationalLayer(asLayer(bad));
    const result = await recoverOperationalLayers({ map, layers: [asLayer(good), asLayer(bad)], isCurrent: () => true });
    expect(result).toEqual({ recovered: 1, failed: ["offline"], skipped: [] });
    expect(parent.layers.items).toEqual([recovered, bad]);
    expect(resolveOperationalLayer(asLayer(bad))).toBe(asLayer(bad));
  });

  it("rolls back the original layer if inserting the replacement fails", async () => {
    const original = layer("target");
    const replacement = layer("replacement");
    original.clone.mockReturnValue(replacement);
    const { parent, map } = fixture([original]);
    const add = parent.layers.add;
    parent.layers.add = (item, index) => {
      if (item === replacement) throw new Error("Cannot insert");
      add(item, index);
    };
    registerOperationalLayer(asLayer(original));
    expect(await recoverOperationalLayers({ map, layers: [asLayer(original)], isCurrent: () => true }))
      .toEqual({ recovered: 0, failed: ["target"], skipped: [] });
    expect(parent.layers.items).toEqual([original]);
    expect(replacement.destroy).toHaveBeenCalledOnce();
  });
});
