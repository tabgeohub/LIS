import PeriodeComp from "./PeriodeComp";
import { useFilterState } from "hooks/zustand/ui";
import FilterSelect from "./FilterSelect";
import { useContent } from "hooks/useContent";
import { FiltersSectionCoreFields } from "./FiltersSectionCoreFields";
import { FilterCard } from "Components/Common/FilterPanelChrome";

export function FiltersSectionFields(props: { userRole: string }) {
  const content = useContent();
  const f = useFilterState();

  return (
    <div className="space-y-lis-section">
      <FiltersSectionCoreFields userRole={props.userRole} />
      <PeriodeComp van={f.van} setVan={f.setVan} tot={f.tot} setTot={f.setTot} />
      <FilterCard>
      <FilterSelect
        label={content.layout.filterSection.herhalen}
        value={f.herhalen}
        setValue={f.setHerhalen}
        options={[
          { label: content.layout.filterSection.geenHerhaling, value: "0" },
          { label: content.layout.filterSection.metHerhaling, value: "1" },
        ]}
      />
      </FilterCard>
    </div>
  );
}
