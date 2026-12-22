import { useMapViewState } from "hooks/zustand/ui";
import { useEffect, useRef } from "react";
import Search from "@arcgis/core/widgets/Search";
import { addPointSearchShellClass } from "Components/Voorbereiding/ViewPlan/Steps/AddPointStep/addPointStepChrome";

export default function SearchWidget() {
  const mapView = useMapViewState((state) => state.mapView);
  const setSearchWidget = useMapViewState((state) => state.setSearchWidget);
  const searchWidgetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapView || mapView.destroyed || !searchWidgetRef.current) return;

    // Keep ArcGIS nodes outside React's child list so panel re-renders cannot wipe the widget.
    const host = document.createElement("div");
    searchWidgetRef.current.appendChild(host);

    const search = new Search({
      view: mapView,
      container: host,
      includeDefaultSources: true,
    });

    setSearchWidget(search);

    const complete = search.on("search-complete", (event) => {
      const geometry = event.results?.[0]?.results?.[0]?.feature?.geometry;
      if (geometry) {
        mapView.goTo({
          target: geometry,
          zoom: 15,
        });
      }
    });

    return () => {
      complete.remove();
      search.destroy();
      host.remove();
    };
  }, [mapView, setSearchWidget]);

  return (
    <div className={addPointSearchShellClass}>
      <div ref={searchWidgetRef} className="w-full min-w-0" />
    </div>
  );
}
