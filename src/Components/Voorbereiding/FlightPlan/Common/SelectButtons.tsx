import { updateVisibleSelection } from "./filterFeatures";

type Selection = {
  visible: number[];
  selected: number[];
  setSelected: (ids: number[]) => void;
};

function countVisibleSelection({ visible, selected }: Selection) {
  const ids = new Set(selected);
  return visible.filter((id) => ids.has(id)).length;
}

export default function SelectButtons({ points, geometries }: {
  points: Selection;
  geometries: Selection;
}) {
  const total = points.selected.length + geometries.selected.length;
  const visible = points.visible.length + geometries.visible.length;
  const checked = countVisibleSelection(points) + countVisibleSelection(geometries);

  function toggleAll(select: boolean) {
    for (const group of [points, geometries]) {
      if (group.visible.length) {
        group.setSelected(updateVisibleSelection(group.selected, group.visible, select));
      }
    }
  }

  return (
    <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 text-sm">
      <label className="flex min-h-9 cursor-pointer items-center gap-2 text-shell-label">
        <input
          type="checkbox"
          className="checkboxClass"
          ref={(node) => {
            if (node) node.indeterminate = checked > 0 && checked < visible;
          }}
          disabled={!visible}
          checked={visible > 0 && checked === visible}
          onChange={(event) => toggleAll(event.target.checked)}
        />
        Alles selecteren
      </label>
      <span role="status" className="tabular-nums text-shell-label">{total} geselecteerd</span>
    </div>
  );
}
