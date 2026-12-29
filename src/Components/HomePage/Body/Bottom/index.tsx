import Head from "./Head";
import { useState } from "react";
import ClickedTableFunctions from "./ClickedTableFunctions";
import PointsView from "./PointsView";
import { useOpenTable } from "hooks/zustand/ui";
import PlansView from "./PlansView";
import { tableActionMenuClass } from "./bottomPanelClasses";

export default function Bottom({
  vluchtnummer,
  containerHeight,
  containerWidth,
}: {
  vluchtnummer: string;
  containerHeight: number;
  containerWidth: number;
}) {
  const { view } = useOpenTable();

  const [showTableDiv, setShowTableDiv] = useState(false);

  return (
    <div className="relative h-full w-full min-w-0 max-w-full flex flex-col overflow-visible">
      {showTableDiv && (
        <div className={tableActionMenuClass}>
          <ClickedTableFunctions />
        </div>
      )}

      <div className="shrink-0">
        <Head
          vluchtnummer={vluchtnummer}
          setShowTableDiv={setShowTableDiv}
          showTableDiv={showTableDiv}
        />
      </div>

      <div className="flex-1 min-h-0 min-w-0 overflow-hidden">
        {view === "points" && (
          <PointsView
            containerHeight={containerHeight}
            containerWidth={containerWidth}
          />
        )}

        {view === "flightPlans" && (
          <PlansView
            containerHeight={containerHeight}
            containerWidth={containerWidth}
          />
        )}
      </div>
    </div>
  );
}
