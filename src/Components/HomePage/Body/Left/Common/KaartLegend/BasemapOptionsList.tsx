import { classNames } from "helpers/dom/classNames";
import {
  BASEMAP_OPTIONS,
  BASEMAP_THUMBNAILS,
  type UsedPlace,
} from "./basemapsListHelpers";
import type { BasemapsType } from "Types";

export function BasemapOptionRow(props: {
  item: { id: BasemapsType; label: string };
  usedPlace: UsedPlace;
  basemap: string;
  ondergrond: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const { item, usedPlace, basemap, ondergrond, onChange } = props;
  const selected = basemap === item.id;

  return (
    <div
      className={classNames(
        "flex items-center px-3 py-1.5 transition-colors duration-[120ms] motion-reduce:transition-none",
        selected ? "bg-shell-selected" : "hover:bg-shell-hover",
        usedPlace === "Kaartlagen" && "pl-14"
      )}
    >
      {usedPlace === "Map" && (
        <img
          src={BASEMAP_THUMBNAILS[item.id]}
          alt={`${item.label} preview`}
          className={classNames(
            "mr-2 h-6 w-6 shrink-0 rounded-control border object-cover",
            selected ? "border-primary" : "border-border"
          )}
          draggable={false}
        />
      )}
      <input
        id={item.id}
        data-id={item.id}
        type="radio"
        name="basemap"
        checked={selected}
        disabled={!ondergrond}
        onChange={onChange}
        className="checkboxClass !h-3 !w-3"
      />
      <label
        htmlFor={item.id}
        className={classNames(
          "ml-2 cursor-pointer select-none text-sm",
          selected ? "font-semibold text-shell-selected-text" : "text-shell-text"
        )}
      >
        {item.label}
      </label>
    </div>
  );
}

export function BasemapOptionsList(props: {
  usedPlace: UsedPlace;
  basemap: string;
  ondergrond: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="mt-2 space-y-0.5 pl-2">
      {BASEMAP_OPTIONS.map((item) => (
        <BasemapOptionRow key={item.id} item={item} {...props} />
      ))}
    </div>
  );
}
