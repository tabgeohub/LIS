import { useLayoutEffect, useRef, useState } from "react";

/** Retain the last measured height while the workspace is temporarily hidden. */
export default function useMapSectionHeight() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerHeight, setContainerHeight] = useState(0);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const update = (height: number) => {
      if (height > 0) setContainerHeight((previous) => previous === height ? previous : height);
    };
    update(element.clientHeight);
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) update(entries[0].contentRect.height);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { containerRef, containerHeight };
}
