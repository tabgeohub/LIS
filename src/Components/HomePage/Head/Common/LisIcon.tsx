import { classNames } from "helpers/dom/classNames";
import { lisIconPublicUrl } from "./lisIconRegistry";

/**
 * Renders a local LIS SVG at a stable size.
 * Public assets are referenced by URL. Vite does not allow importing /public files.
 * Forced-colors swaps the bitmap for a mask so the icon follows CanvasText.
 */
export default function LisIcon({
  relativePath,
  className,
  disabled = false,
}: {
  relativePath: string;
  className?: string;
  disabled?: boolean;
}) {
  const src = lisIconPublicUrl(relativePath);
  const box = classNames(
    "lis-icon relative inline-block shrink-0",
    disabled && "lis-icon--disabled",
    className ?? "h-6 w-6"
  );

  return (
    <span className={box} aria-hidden="true">
      <img
        src={src}
        alt=""
        width={24}
        height={24}
        draggable={false}
        className="lis-icon-color h-full w-full object-contain"
      />
      <span
        className="lis-icon-forced"
        style={{
          WebkitMaskImage: `url("${src}")`,
          maskImage: `url("${src}")`,
        }}
      />
    </span>
  );
}
