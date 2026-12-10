import { useAuth } from "hooks/zustand/ui";
import EditPointTabs from "./EditPointTabs";
import KaartlagenlijstTab from "./KaartlagenlijstTab";
import SelectedTab from "./SelectedTab";
import { useOpenResultTab } from "hooks/zustand/ui";
import ResultTab from "./ResultTab";
import { useOpenSearchedTab } from "hooks/zustand/ui";
import SearchedTab from "./SearchedTab";

export default function BottomTabs() {
  const { user } = useAuth();
  const { openResultTab } = useOpenResultTab();
  const { openSearchedTab } = useOpenSearchedTab();

  return (
    <>
      {user.user_id !== 0 && (
        <div className="flex h-full min-w-0 flex-1 overflow-x-auto thin-scrollbar">
          <KaartlagenlijstTab />

          <SelectedTab />

          {openResultTab && <ResultTab />}

          {openSearchedTab && <SearchedTab />}

          <EditPointTabs />
        </div>
      )}
    </>
  );
}
