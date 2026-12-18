import Head from "./Head";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import LayersList from "./LayersList";
import BasemapsList from "./BasemapsList";

export default function KaartLegend() {
  const { selectedBottomTab } = useSelectedBottomTabState();

  return (
    <>
      {selectedBottomTab === "Kaartlagenlijst" && (
        <div className="flex h-full min-h-0 flex-col">
          <Head />

          <div className="min-h-0 flex-1 overflow-y-auto thin-scrollbar overflow-x-hidden">
            <LayersList />

            <BasemapsList />
          </div>
        </div>
      )}
    </>
  );
}
