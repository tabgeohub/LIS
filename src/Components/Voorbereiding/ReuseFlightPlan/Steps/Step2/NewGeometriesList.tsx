import { useContent } from "hooks/useContent";
import {
  useGeometriesStore,
  Geometry,
} from "hooks/features";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useEffect, useState } from "react";
import SelectableGeometryList from "./SelectableGeometryList";
import { reuseSectionHeadingClass } from "./reuseStep2Chrome";

export default function NewGeometriesList() {
  const { selectedPlan, newGeometries, setNewGeometries } =
    useReuseFlightPlan();
  const { dbGeometries } = useGeometriesStore();
  const [planGeometries, setPlanGeometries] = useState<Geometry[]>([]);

  useEffect(() => {
    const planGeoms = (selectedPlan as any)?.geometries || [];
    const planGeometryIds = planGeoms.map((g: any) => g.id);

    const availableGeometries = dbGeometries.filter(
      (geometry) => !planGeometryIds.includes(geometry.id)
    );

    setPlanGeometries(availableGeometries);
  }, [dbGeometries, selectedPlan]);

  const content = useContent();

  if (!planGeometries || planGeometries.length === 0) {
    return null;
  }

  return (
    <div className="pb-3">
      <p className={reuseSectionHeadingClass}>
        {content.voorbereiding.vluchtplanHergebruiken.step2.geometriesText3}
      </p>

      <SelectableGeometryList
        geometries={planGeometries}
        selectedIds={newGeometries}
        setSelectedIds={setNewGeometries}
      />
    </div>
  );
}
