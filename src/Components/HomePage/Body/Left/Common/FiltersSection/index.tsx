/* eslint-disable react-hooks/exhaustive-deps */
import TabHeader from "../TabHeader";
import { useFilterState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useEffect } from "react";
import { useAuth } from "hooks/zustand/ui";
import { FiltersSectionFields } from "./FiltersSectionFields";
import { FiltersSectionActions } from "./FiltersSectionActions";
import { usePanelHelp } from "../PanelHelp/usePanelHelp";
import { panelBodyClass } from "../leftPanelStyles";

export default function FiltersSection() {
  const { setRegio } = useFilterState();
  const content = useContent();
  const { user } = useAuth();
  usePanelHelp(content.layout.filterSection.text);

  useEffect(() => {
    if (!user.role || user.role === "admin") return setRegio("");
    setRegio(user.role);
  }, [user.role]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <TabHeader />
      <div className={`min-h-0 flex-1 overflow-y-auto bg-shell-ribbon thin-scrollbar ${panelBodyClass}`}>
        <FiltersSectionFields userRole={user.role ?? ""} />
      </div>
      <FiltersSectionActions />
    </div>
  );
}
